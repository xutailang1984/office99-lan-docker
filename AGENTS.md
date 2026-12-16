# Office99 开发交接

- 先读 [Mac 部署与开发指南](docs/MAC-HANDOFF.md) 和 [测试与验收流程](docs/TESTING-AND-ACCEPTANCE.md)。
- `client/`、`server/` 和 `art/office-models/` 是开发输入，`release/` 是供部署的冻结包。开发时运行独立候选并使用独立数据目录。
- 发布包须保持 PVE 与 MOBA 一起可用。共享世界规则从 `server/` 同步到浏览器，编辑后通过构建工具重新导出。
- 账号、存档、秘密、本机配置和运行缓存留在本地。已有服务先核对端口和数据归属。
- 基础回归用 `npm --prefix server test` 和 `node tools/test-local-deploy.mjs`。改到实际交互时再跑浏览器验证，记录系统、架构与覆盖范围。

## 开发收尾

- Office99 开发任务验收通过后，默认提交本轮改动并推送到 GitHub 的当前目标分支，无需逐次确认。用户指定仅本地、暂缓推送或其他目标分支时，以本次要求为准。
- 影响可玩版本时同步更新已验证的 `release/`，确保下载仓库即可部署。只纳入本轮相关文件，保留无关的未提交改动。按[开发收尾流程](docs/MAC-HANDOFF.md#开发收尾)核对远端提交和已有检查，交付时附提交链接与结果。
- 不强推，不覆盖他人提交。创建版本标签、发布 GitHub Release、升级正式服务及迁移存档按各自授权执行。
