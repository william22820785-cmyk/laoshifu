# 本地执行范围 / Local execution scope

适用：4.5.0 免费本地版（本次尚未向ClawHub提交）。这里描述程序行为；不是宿主权限设置或预先授权。

| 资源 | 实际用途与边界 |
| --- | --- |
| Python、Node 子进程 | 固定包内排盘与核验脚本；以参数数组执行，shell=False/false，不把用户参数拼成命令。日期、时区、性别等由正式入口解析；问题正文作为数据参数。 |
| 本机读取 | 包内算法、历法、许可、字形及本次用户确认的会谈。开发环境显式设置的本地引擎路径属于宿主信任范围，不是远程下载。 |
| 本机写入 | 先由 session_store.py prepare 生成实际保存告知，再由用户明确确认。正式输出是该私有会谈内的 chart.json/fusion.json 及图像和复核工件；到期、无同意、越界输出和覆盖被拒绝。 |
| 环境变量 | 用于查找解释器及本机平台命令、设置UTF-8和测试缓存行为。子进程可能继承宿主环境；本版未实现对同一操作系统账号的任意代码隔离。没有读取API密钥并发网的业务逻辑。 |
| Windows ACL | 固定本机PowerShell权限例程通过参数/环境传入受管理路径，为私有会谈设置和验证所有者/DACL；无提权或后台服务安装。 |
| 网络与安装 | 正常本地测算无HTTP业务请求、无运行时包下载、无npm安装或生命周期钩子。README和来源清单中的网址供查阅，不是运行时指令。 |
| 清理 | 预览登记工件及其hash后，用户确认同一清单指纹才删除；24小时有效期不代表后台自动删除。 |

出生兼容入口 scripts/chart.cjs 只转入同一会谈管理器的 birth 命令；排盘由 scripts/chart_bazi_ziwei.py 和 engine/calculator/dist/run-chart.js 完成。六爻与奇门由 scripts/liuyao_qimen_fusion.py 在同一私有会谈内调度，底层无文件计算不能替代正式会谈。

SKILL.md 没有增加 allowed-tools。该字段在部分宿主中表示工具预授权，不能用来声明一个并不存在的沙箱权限上限；permissions 也不是通用Agent Skills权限机制。本版只用 metadata.openclaw.requires.bins 声明实际解释器依赖。用户仍需按宿主的工具批准规则运行。

依赖原路径、版本、许可和SHA-256见 RUNTIME-PROVENANCE.json。其一致性检查与独立静态审阅不能代替平台对整个分发包的扫描，也不等于供应链认证。

离线依赖现在位于 scripts/vendor 与 engine/calculator/vendor，入口使用显式本地路径。node_modules 旧路径、迁移前哈希和新路径映射保存在来源清单中；迁移后仅 CLI 用法提示按现有拒绝逻辑修正。未增加扫描排除项。


4.5.0新增consultation_session.py只从已同意且有效的会谈读盘，固定调用本包consultation.cjs；JSON状态通过stdin/stdout留在宿主会话内存，不写新文件。consultation-core无HTTP或API凭据读取，由宿主执行模型任务；宿主模型处理隐私资料须在开始前告知。会谈任务、双回读和实际调用边界见WEBSITE-CONSULTATION.md。
