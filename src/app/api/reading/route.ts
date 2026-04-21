import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// 缓存 ZAI 实例，避免每次请求都重新初始化
let zaiInstance: ReturnType<typeof ZAI.create extends Promise<infer T> ? () => T : never> | null = null;
let zaiPromise: Awaited<ReturnType<typeof ZAI.create>> | null = null;

async function getZAI() {
  if (zaiInstance) return zaiInstance;
  if (!zaiPromise) {
    zaiPromise = ZAI.create();
    zaiInstance = await zaiPromise;
  }
  return zaiInstance;
}

export async function POST(req: NextRequest) {
  const startTime = Date.now();
  try {
    const [zai, body] = await Promise.all([
      getZAI(),
      req.json()
    ]);
    const { question, cards, spreadType } = body;
    const initTime = Date.now() - startTime;
    console.log(`Reading API: initialized in ${initTime}ms`);

    if (!question || !cards || !Array.isArray(cards)) {
      return NextResponse.json(
        { error: '缺少必要参数：问题、牌阵或卡牌信息' },
        { status: 400 }
      );
    }

    const spreadNames: Record<number, string> = {
      1: '灵犀一牌',
      3: '时间之流',
      5: '五芒星阵'
    };

    const cardsDescription = cards
      .map((c: { cardName: string; isReversed: boolean; positionName: string }) => {
        return `第${c.positionName}位: ${c.cardName}${c.isReversed ? '（逆位）' : '（正位）'}`;
      })
      .join('\n');

    const prompt = `占卜牌阵: ${spreadNames[spreadType] || spreadType + '牌阵'}
用户问题: ${question}

抽到的牌:
${cardsDescription}

请按照以下格式用中文回复：

---
## 牌面解读

${cards.map((c: { cardName: string; isReversed: boolean; positionName: string; positionDesc: string }) => `### ${c.positionName} — ${c.cardName}${c.isReversed ? '（逆位）' : '（正位）'}
${c.positionDesc}
给出这张牌在此位置的解读（80-120字）`).join('\n\n')}

---
## 综合解读

给出综合分析和建议（150-250字）`;

    console.log('Reading API: start calling AI...');
    const aiStart = Date.now();

    const result = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: '你是拥有30年经验的塔罗牌大师，精通各种牌阵和象征体系。解读深入、精准、富有同理心，带有神秘诗意。从积极角度给予指引。用简体中文回复。'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1500
    });

    const aiTime = Date.now() - aiStart;
    console.log(`Reading API: AI responded in ${aiTime}ms`);

    const content = result.choices?.[0]?.message?.content || '';

    // Parse the response into individual card readings and summary
    const cardReadings = cards.map((c: { cardId: number; cardName: string; isReversed: boolean; positionName: string; positionDesc: string }) => ({
      cardId: c.cardId,
      cardName: c.cardName,
      isReversed: c.isReversed,
      positionName: c.positionName,
      positionDesc: c.positionDesc,
      reading: content
    }));

    // Extract summary section
    let summary = '';
    const summaryMatch = content.match(/## 综合解读\s*\n([\s\S]*?)(?:---|$)/);
    if (summaryMatch) {
      summary = summaryMatch[1].trim();
    } else {
      summary = content.slice(-500);
    }

    // Try to extract individual card readings
    const positionSections = content.split(/### /).filter(s => s.trim());
    if (positionSections.length > 1) {
      positionSections.forEach((section) => {
        const posMatch = section.match(/^(.+?)\s*[—–-]\s*(.+?)(?:（.+?）)?\s*\n([\s\S]*)$/);
        if (posMatch) {
          const posName = posMatch[1].trim();
          const readingText = posMatch[3].trim();
          const idx = cardReadings.findIndex(r => r.positionName === posName);
          if (idx !== -1) {
            cardReadings[idx] = { ...cardReadings[idx], reading: readingText };
          }
        }
      });
    }

    const totalTime = Date.now() - startTime;
    console.log(`Reading API: total time ${totalTime}ms`);

    return NextResponse.json({
      readings: cardReadings,
      summary,
      fullText: content
    });
  } catch (error: unknown) {
    console.error('Reading API error:', error);
    const message = error instanceof Error ? error.message : '未知错误';
    return NextResponse.json(
      { error: '占卜过程中出现了问题，请稍后再试。', detail: message },
      { status: 500 }
    );
  }
}
