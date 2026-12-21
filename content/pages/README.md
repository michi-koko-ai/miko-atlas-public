# 一图读懂 pages

One folder per entry, named by the entry id (content/entries/YYYY/MM/<id>.json). The entry's `onepage` field links the live private page.

    <entry-id>/
      index.html        the page as shipped (tall image + clickable blocks + detail sections)
      spec.json         input for the miko-one-image skill (michi-koko-ai/miko-design, .agents/skills/miko-one-image); re-render with scripts/render.py
      img/one-pager.webp  the tall summary image, drawn by Miko (not an official figure)
      img/*.webp        original figures from the source, each credited in the page caption and in credits.md
      credits.md        source link and who owns each figure

Original figures stay in this private repo only. Before any public version, remove them or check each license.

## 发布和留档是一件事的两份回执

今后用 Miko One Image 或 Miko Design 完成的知识图，也保存到私有知识海图的 /research/one-image/ 或对应该研究，并在本仓库保留长图、源稿（JSON/SVG 或可重建输入）、署名/原文和版本。报告成果还要在 content/review 下登记 evidence 事件。发布后核对 Site 页面与 GitHub main 上的提交；二者没有都成功时按 pending 处理。历史图只回填一次，不计作今天新做。没有证明允许复用的第三方配图，只保留原文链接，不复制到新归档面。

公开版只收 Miko 自己画的图；原文配图、spec.json 源稿和全译在私有存档 miko-atlas。
