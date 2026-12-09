import { consoleInfo } from "../util/log"
import { getAssetsHost } from "../util/tools"

export class PagefindFactory {
    private pagefind?: any

    async getPagefind() {
        await this.checkPagefindReady()
        return this.pagefind
    }

    private async checkPagefindReady() {
        if (this.pagefind != null) return
        const pagefindUrl: string = this.getBaseUrl() + "/pagefind.js"
        consoleInfo("Pagefind url is " + pagefindUrl)
        // vite 会对所有 import 进行打包、拆分，对于 src 中不存在的远程 js，打包时会因为找不到而异常
        // 添加此注释可以避免 vite 对这里的 import 打包，而是在运行时引入
        this.pagefind = await import(/* @vite-ignore */ pagefindUrl)
        // await this.pagefind.options({
        //     bundlePath: "/npm/",
        // })
        this.pagefind.init()
    }

    private getBaseUrl(): string {
        return getAssetsHost() + "/assets/pagefind"
    }
}