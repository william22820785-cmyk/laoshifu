> V4.5.0: website consultation-core sync, retained corrections and user wording, dual-method readback, six-throw coin casting. Host model required; no bundled API keys. See SKILL.md and references/WEBSITE-CONSULTATION.md. Platform review status is independent of this source release.

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md)

# 老师傅 · 走近中华文化的精神世界

人生有些时候适合向前一步，有些时候需要耐心，还有些时候，换一条路才看得见新的天地。老师傅邀你从一个人的时间、关系和处境出发，走近中华文化理解人生与变化的精神脉络。

先想一颗种子：它自身的力量、所处的土壤、天气和时节都很重要。通过故事、文化讲解和传统解读，你可以从熟悉的生活走近这套观察。先读[文化欢迎引导](references/CULTURAL-WELCOME.zh.md)，也可以说“先讲一个文化故事”，无需提供个人资料。

- [看两份完整模拟示例、安装入口与两版区别](references/TRY-IT.md)
- [AI实际执行的技能说明](SKILL.md)
- [这次更新了什么](CHANGELOG.md)

你可以问事业、感情、财运，或说清一件具体事情和期限。资料不足先补齐；时辰不详不编造命盘。同一个问题沿用原盘继续追问。

免费版引擎随包本地运行，仍需兼容的Agent、Python和Node.js；宿主模型/平台费用按你自己的平台规则。托管版也需要Agent，先完整交付、认可后才结算1.99元。

本版提供的是传统文化解读，不承诺现实预测准确率。所有展示示例为固定模拟资料，不能作为客户应验，也不能直接套用在真实用户身上。


正式个案只有在你明确要求传统测算并同意本机保存后才开始；普通现实建议不自动索要生辰。默认会谈有效期24小时，到期后不再运行，需预览并确认清理，无后台自动删除。[保存位置与清理说明](references/SESSION-PRIVACY.md)。

**对于喜爱中华传统文化的你来说，老师傅就是你最好的引路人。**

21世纪，中国世纪已经到来。越来越多中国人正在潜心研究、重新掌握这些古老术数。愿意先行一步的你，也有机会亲自走近这片千年智慧与传奇交织的天地。

那些隔着语言与古书显得遥远的故事、观察与传承，今天，都可以从你自己的一个问题开始。

[读历史与传奇](references/HISTORY-AND-LEGEND.md)

## 从 ClawHub 安装

已有 ClawHub CLI 时，运行：

```sh
clawhub install @william22820785-cmyk/skill
```

命令同时指定发布者和当前技能标识，安装的是老师傅。保留整个安装目录，并让 Agent 加载其中的 `SKILL.md`；个人排盘还需要 Python 和 Node.js。

## 多语言体验

固定示例支持中文、英文、西语和葡语：`python scripts/preview_examples.py --example contract --lang en`。实际解读跟随用户语言；计算标签、证据字段保留原文供核对。海外出生地使用历史时区与真太阳时，夏令时歧义先核实。见[多语言与跨文化规则](references/INTERNATIONAL.md)。

对外讲解的专业名词出现次数，占全部名词出现次数须低于14%；按实际语言审读并绑定名词清单，不按字符或总字数稀释。详见[文化叙事与计数规则](references/CULTURAL-NARRATIVE.md)。
