/**
 * Vite Script To Body プラグイン
 *
 * ビルド時: Viteが<head>に挿入するscriptタグを</body>直前に移動する
 * これによりCSSの<link>がscriptより先に来てFOUCを防ぐ
 */
export default function vitePluginScriptToBody() {
  return {
    name: 'vite-plugin-script-to-body',
    enforce: 'post',
    apply: 'build',

    transformIndexHtml(html) {
      // headから scriptタグを行ごと抜き出し、抜いた後に残る空白だけの行を消す
      const scriptTags = []
      const cleaned = html
        .replace(/^[ \t]*<script\b[^>]*>[^<]*<\/script>[ \t]*\n/gim, (match) => {
          scriptTags.push(match.trim())
          return ''
        })
        .replace(/^[ \t]+\n/gm, '')

      if (scriptTags.length === 0) return html

      // </body>直前に挿入（body 直下の要素と同じ4スペース）
      return cleaned.replace(/[ \t]*<\/body>/, `${scriptTags.map(tag => `    ${tag}`).join('\n')}\n  </body>`)
    },
  }
}
