# Hidden Confidence

**Certified LLM Judgment via Adaptive Representation Search**

Yanji He · Tao Zhong · Wei Wang

[Project page](https://hidden-confidence.github.io/) · [Extended paper](https://hidden-confidence.github.io/paper.pdf) · [Code availability](https://hidden-confidence.github.io/#code) · [BibTeX](https://hidden-confidence.github.io/citation.bib)

This repository hosts the project website. The research implementation will be linked from the [code section](https://hidden-confidence.github.io/#code) when it is public.

## Update the website on GitHub

Editors can make every change in a browser. Commit to `main` or merge a pull request into `main`. GitHub Pages publishes the updated files at the same address.

| Task | Open on GitHub | What to change |
| --- | --- | --- |
| Add the arXiv preprint | [Edit links.json](https://github.com/hidden-confidence/hidden-confidence.github.io/edit/main/links.json) | Set `arxiv` to the full HTTPS address of the abstract on arxiv.org. |
| Publish the code link | [Edit links.json](https://github.com/hidden-confidence/hidden-confidence.github.io/edit/main/links.json) | Set `code` to the public HTTPS repository URL. Both Code links update and the pending labels disappear. |
| Replace the extended paper | [Upload files](https://github.com/hidden-confidence/hidden-confidence.github.io/upload/main) | Upload the new PDF as `paper.pdf` in the repository root. Check the section links in `index.html` if pagination changed. |
| Update the citation | [Edit citation.bib](https://github.com/hidden-confidence/hidden-confidence.github.io/edit/main/citation.bib) | The on-page text, copy button and download all use this file. Check the citation metadata in `index.html` as well. |
| Update authors, text, results or links to PDF pages | [Edit index.html](https://github.com/hidden-confidence/hidden-confidence.github.io/edit/main/index.html) | Keep the author list, figures, numbers, page references and sharing preview in sync with the paper. |

Keep an unavailable link as an empty string in `links.json`. Use double quotes around the URLs and keep the comma between entries. The PDF remains accessible when the arXiv link is added.

## Publishing and access

- [Pages settings](https://github.com/hidden-confidence/hidden-confidence.github.io/settings/pages) should use **Deploy from a branch**, branch `main`, folder `/(root)`. The website consists of plain HTML, CSS, JavaScript and assets.
- Check the most recent **pages build and deployment** in [Actions](https://github.com/hidden-confidence/hidden-confidence.github.io/actions) and open the [live site](https://hidden-confidence.github.io/) in a signed-out browser. Verify the paper and changed links.
- To restore an earlier version, open the [commit history](https://github.com/hidden-confidence/hidden-confidence.github.io/commits/main/), inspect the previous file and commit its contents as a new change.
- The public address depends on retaining the organization name, repository name and Pages configuration. Organization owners can grant maintainers write access to this repository using their own GitHub accounts.
- Only commit public website files. Keep credentials, private research files and manuscript sources out of this repository.
