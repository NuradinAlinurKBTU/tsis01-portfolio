const languageLinks = document.querySelectorAll('[data-language-link]');

function sectionFragment(hash) {
  try {
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    return target?.matches('main, main section, #learning') ? hash : '';
  } catch {
    return '';
  }
}

function preserveSection() {
  const sectionHash = sectionFragment(window.location.hash);
  for (const link of languageLinks) {
    link.href = link.dataset.languageLink + sectionHash;
  }
}

preserveSection();
window.addEventListener('hashchange', preserveSection);
