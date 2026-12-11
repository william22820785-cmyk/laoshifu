![Laoshifu · 老师傅 — a real BaZi and Zi Wei chart engine that runs entirely on your machine](assets/hero-laoshifu.png)

# Laoshifu · A doorway into the living spirit of Chinese culture

[中文](README.zh-CN.md) · [Español](README.es.md) · [Português](README.pt-BR.md)

[![License: MIT-0](https://img.shields.io/badge/license-MIT--0-c9963c)](LICENSE.txt)
[![Release](https://img.shields.io/badge/release-4.4.10-c9963c)](CHANGELOG.md)
[![Chart engine](https://img.shields.io/badge/chart%20engine-4.2.0-2f7fa8)](CHANGELOG.md)
[![Birth data stays local](https://img.shields.io/badge/birth%20data-stays%20local-3fb950)](references/SESSION-PRIVACY.md)
[![Python 3.11+](https://img.shields.io/badge/python-3.11%2B-2f7fa8)](requirements-international.txt)
[![Node 20+](https://img.shields.io/badge/node-20%2B-2f7fa8)](references/RUNTIME-DEPENDENCIES.md)

**A real chart engine, not a prompt wrapper.** BaZi and Zi Wei Dou Shu for birth questions; Liu Yao and Qi Men Dun Jia for event questions — computed locally, explained in your language, with the disagreements left visible instead of smoothed over.

**Understand the season you are in.**


Some moments invite a step forward. Others call for patience, care, or a change of direction. Laoshifu welcomes you into a Chinese tradition of exploring how a person and a changing world meet: your character, your relationships, and the possibilities of this moment.

Begin with the image of a seed. Its strength matters, and so do the soil, the weather, and the season. Through stories, cultural explanations and traditional readings, you can explore a way of attending to life that holds the person and their circumstances together.

Your curiosity is enough to start. [Read the cultural welcome](references/CULTURAL-WELCOME.en.md), explore an idea, or try a complete synthetic example before sharing personal details. The GitHub skill is free.

**If you love Chinese tradition, Laoshifu is your best guide into its living wonders.**

The Chinese century is here. More and more people in China are devoting themselves to studying and reclaiming these ancient arts. You, too, can take an early step into this world of enduring wisdom and legend.

The stories, insights and traditions that once felt distant across languages and old books can now begin with a question of your own.

[Explore the history and legends](references/HISTORY-AND-LEGEND.md)

## Try it before sharing anything personal

Download or clone the repository and run a fixed preview from its directory:

```sh
git clone https://github.com/william22820785-cmyk/laoshifu.git
cd laoshifu
python scripts/preview_examples.py --welcome --lang en
```

Then choose `--example contract` or `--example birth` for a fixed example; `--list` lists both. Use `--lang es`, `--lang pt-BR` or `--lang zh` for the other shipped translations. A preview needs only Python; personal chart calculation also needs Node.js and a compatible agent. Use `python3` if that is your system's Python command.

The examples are **fixed synthetic cases**, not customer testimonials. The translated previews verify both their source chart/review bundle and their translation checksums. They do not collect input, create a personal session, call a network service or start a payment.

## Install from ClawHub

With the ClawHub CLI installed, run:

```sh
clawhub install @william22820785-cmyk/skill
```

This selects Laoshifu by its publisher and current ClawHub slug. Keep the full installed folder and load its `SKILL.md` with your agent. Personal readings require Python and Node.js.

## Use it with an agent

Use a local agent that can load a `SKILL.md` skill and execute Python and Node.js. Python 3.11+ and Node.js 20+ are recommended. Point the agent at the absolute path to this repository's [SKILL.md](SKILL.md), or install the repository into the skill directory documented by your host. There is no universal install location across hosts. Do not import just `SKILL.md`: keep its scripts, engine, examples and references together.

Start with this explicit prompt:

> Use Laoshifu from this folder's SKILL.md. Reply in English. Start with the cultural welcome using --welcome --lang en. Let me choose a cultural idea, a fixed example, or a personal reading. Do not ask for birth details or start a case for the cultural welcome.

If you choose a personal reading later:

> I explicitly want a traditional Chinese divination reading about [one question and its deadline]. First explain what information you need and how the local session is saved.

The skill only begins personal divination after an explicit request. Before collecting personal details or writing case artifacts, the agent shows the actual local storage path, expiry and cleanup steps, then asks for consent. The default session lifetime is 24 hours. **Expiry stops further use; it does not automatically delete files.** Cleanup requires a preview and confirmation. Your chat provider's processing, chat history and backups are separate from this local tool.

## Languages and birthplaces

English, Spanish, Portuguese and Chinese have shipped onboarding and fixed previews. The AI can explain personal readings in your preferred language; that depends on the host model. Calculation labels and some audit output retain their Chinese source text. Translation coverage does not mean every host, language or location has been tested.

For overseas birth readings, provide the **birth city and country, local date and clock time**. Use ISO dates (YYYY-MM-DD) to avoid month/day ambiguity. The international route resolves the historical IANA time zone and applies the package's true-solar-time convention. It does not assume UTC+8 or today's UTC offset. Unknown locations need a verified IANA zone and longitude. Ambiguous or nonexistent times at daylight-saving transitions stop for clarification.

Windows and other systems without an IANA database need this small dependency, installed into the Python environment used by your agent:

```sh
python -m pip install -r requirements-international.txt
```

Event calculations accept UTC offsets in 15-minute steps, including +5.5 and +5.75. Check the offset at the question's location and date. Solar-term boundaries and other calendar conventions still need careful review; this release does not certify every historical birthplace.

## For reviewers

Try the birth and contract previews, compare two languages, then inspect the input and review files in [examples](examples). The [reviewer guide](references/REVIEWER-GUIDE.md) lists specific things to test and how to report a problem without posting personal data. Independent criticism is welcome. There is no request for a positive review, purchase or affiliate signup.

## Cost and version

**The GitHub edition is free.** It has no checkout, payment key or paid account requirement. Your AI host may charge its own model or subscription fees. Overseas payment options for a future paid service are undecided and do not affect access to this edition.

Skill release: **4.4.10**. Chart engine: **4.2.0**; this update improves localization and input handling, without claiming better predictive accuracy. See [changes](CHANGELOG.md), [Chinese usage details](references/TRY-IT.md), [cross-cultural rules](references/INTERNATIONAL.md), and [license](LICENSE.txt).

## If you would like the traditional method names

Each introduction brings together a documented historical stream and its inherited legends. The [history and story cards](references/HISTORY-AND-LEGEND.md) lead from old books, mountain hermits and culture heroes into the present question.

Birth readings use BaZi and Zi Wei Dou Shu. One organizes a birth date and time into a traditional pattern; the other offers a star-chart perspective. Event readings use Liu Yao and Qi Men Dun Jia to look at one specific question from two symbolic perspectives. Each reading explains its view and limits, and keeps disagreements visible. Their predictions are not scientifically established.

The [cultural guide](references/CULTURAL-NARRATIVE.md) explains how stories and classical ideas enter the experience. Public explanations keep specialist noun mentions below 14% of all noun mentions, with reviewed annotations and reproducible counting.


## 运行边界补充
生成个人盘面必须使用已同意且未到期的私有会谈。旧chart.cjs退役。直接命令不能绕过会谈保存边界。工具/依赖清单见references/RUNTIME-DEPENDENCIES.md（从references内阅读时省去前缀）。有效期不是自动删除；不承诺宿主云端用户隔离。
