import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'node:fs'

const pkg = JSON.parse(
	fs.readFileSync(path.resolve(import.meta.dirname, 'package.json'), 'utf-8')
) as { version?: string }

// 可选：清理版本号，避免特殊字符影响目录名
const version = (pkg.version ?? '0.0.0').replace(/[^\w.-]/g, '_')

// 创建移动 manifest 的插件
function moveManifestToJekyllData(): Plugin {
	return {
		name: 'move-manifest-to-jekyll-data',
		apply: 'build',
		closeBundle() {
			const src = path.resolve(import.meta.dirname, '../assets/frontend/.vite/manifest.json');
			const destDir = path.resolve(import.meta.dirname, '../_data');
			const dest = path.join(destDir, 'vite_manifest.json');

			if (!fs.existsSync(src)) return;

			// 确保 _data 目录存在
			fs.mkdirSync(destDir, { recursive: true });
			// 移动并覆盖旧清单，避免 manifest.json 残留在静态资源目录中
			fs.renameSync(src, dest);
		},
	};
}

// https://vite.dev/config/
export default defineConfig({
	// 设置基础路径，即拆包后对其它资源的引用路径
	// 设置为相对于当前路径可以保证拆出的包托管到其它位置也能找到所需资源
	base: './',
	build: {
		// 输出的目标版本，默认是兼容当前大部分浏览器的 es2015
		// target: 'esnext', 
		outDir: '../assets/frontend',
		// 生成资源映射清单，默认输出为 outDir/.vite/manifest.json
		manifest: true,
		// 每次构建前清空输出目录
		emptyOutDir: true,
		cssCodeSplit: true,
		rollupOptions: {
			onwarn(warning, defaultHandler) {
				// 抑制第三方依赖 lottie-web 内部使用 direct eval 的告警
				if (warning.code === 'EVAL' && warning.id?.includes('lottie-web')) return
				defaultHandler(warning)
			},
			input: {
				scaffold: path.resolve(import.meta.dirname, 'src/page/scaffold.ts'),
				font: path.resolve(import.meta.dirname, 'src/component/font/font.scss'),
			},
			output: {
				entryFileNames: `blog-[name]-[hash]-${version}.js`,
				chunkFileNames: `chunks/blog-[name]-[hash]-${version}.js`,
				assetFileNames: `assets/blog-[name]-[hash]-${version}[extname]`,
			}
		}
	},
	css: {
		preprocessorOptions: {
			scss: {
				quietDeps: true,
				additionalData: ''
			}
		}
	},
	plugins: [react(), moveManifestToJekyllData()],
	server: {
		cors: true, // 允许来自 Jekyll 端口的跨域模块请求
		origin: 'http://localhost:5173', // 确保 CSS/TS 中引用的静态资源指向 Vite 服务
	},
})
