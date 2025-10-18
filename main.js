const app = document.getElementById("app");

async function render() {
  const posts = await fetch("posts.json").then((r) => r.json());
  const hash = location.hash.slice(1);
  const post = posts.find((p) => p.slug === hash);
  if (post) return renderPost(post);
  return renderIndex(posts);
}

function renderIndex(posts) {
  app.innerHTML =
    "<ul class='index'>" +
    posts
      .map((p) => `<li><a href="#${p.slug}">${p.title}</a> <time>${p.date}</time></li>`)
      .join("") +
    "</ul>";
}

async function renderPost(post) {
  const md = await fetch(`posts/${post.slug}.md`).then((r) => r.text());
  app.innerHTML = `<article>${mdToHtml(md)}</article><p><a href="#">← back</a></p>`;
}

// Deliberately tiny markdown: headings, paragraphs, inline code, links.
function mdToHtml(md) {
  return md
    .split(/\n{2,}/)
    .map((block) => {
      if (block.startsWith("# ")) return `<h1>${block.slice(2)}</h1>`;
      if (block.startsWith("## ")) return `<h2>${block.slice(3)}</h2>`;
      return `<p>${inline(block)}</p>`;
    })
    .join("\n");
}

function inline(text) {
  return text
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

window.addEventListener("hashchange", render);
render();
