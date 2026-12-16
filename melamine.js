const melamineSamples = [
  [2, "20288-6", "20288-6.webp"],
  [2, "20430-17", "20430-17.webp"],
  [2, "20436-26", "20436-26.webp"],
  [2, "20436-4", "20436-4.webp"],
  [2, "20468-20", "20468-20.webp"],
  [2, "20468-8", "20468-8.webp"],
  [2, "20484-2", "20484-2.webp"],
  [2, "20485-4", "20485-4.webp"],
  [2, "20485-8", "20485-8.webp"],
  [2, "20491-2", "20491-2.webp"],
  [2, "60235-2", "60235-2.webp"],
  [2, "Gỗ nâu vân dọc", "go-nau-doc.webp"],
  [2, "Gỗ nâu xám", "go-nau-xam.webp"],
  [2, "Gỗ vân dọc", "go-doc.webp"],
  [3, "20440-11", "20440-11.webp"],
  [3, "20440-13", "20440-13.webp"],
  [3, "20440-15", "20440-15.webp"],
  [3, "20440-19", "20440-19.webp"],
  [3, "Linen kem nhạt", "linen-kem.webp"],
  [1, "20387-14", "20387-14.webp"]
];

function renderMelamine(section, language = 0) {
  const [heading, close, ...groups] = [
    ['Mẫu bề mặt Melamine', 'Đóng', 'Tất cả', 'Màu trơn', 'Vân gỗ', 'Vân vải'],
    ['Melamine finishes', 'Close', 'All', 'Solid colour', 'Wood grain', 'Fabric'],
    ['三聚氰胺饰面样品', '关闭', '全部', '纯色', '木纹', '布纹']
  ][language];
  section.classList.add('mel-gallery');
  section.innerHTML = `
    <h2>${heading}</h2>
    <div class="mel-tabs"></div>
    <div class="mel-grid"></div>
    <dialog aria-label="${heading}">
      <button type="button" aria-label="${close}">×</button>
      <img alt="">
      <div></div>
    </dialog>`;
  const grid = section.querySelector('.mel-grid');
  const tabs = section.querySelector('.mel-tabs');
  const dialog = section.querySelector('dialog');
  dialog.onclick = event => {
    if (event.target === dialog || event.target.closest('button')) dialog.close();
  };
  for (const [group, label, file] of melamineSamples) {
    const card = document.createElement('button');
    card.type = 'button';
    card.dataset.group = group;
    const description = groups[group] + ' · ' + label;
    card.innerHTML = `<img loading="lazy" src="anh/melamine/${file}" alt="">
      <span>${groups[group]}</span><strong>${label}</strong>`;
    card.onclick = () => {
      const image = dialog.querySelector('img');
      image.src = card.querySelector('img').src;
      image.alt = description;
      dialog.querySelector('div').textContent = description;
      dialog.showModal();
    };
    grid.append(card);
  }
  for (const group of [0, 2, 3, 1]) {
    const tab = document.createElement('button');
    const count = melamineSamples.filter(([id]) => !group || id === group).length;
    tab.type = 'button';
    tab.textContent = groups[group] + ' (' + count + ')';
    tab.setAttribute('aria-pressed', group === 0);
    tab.onclick = () => {
      for (const option of tabs.children) option.setAttribute('aria-pressed', option === tab);
      for (const card of grid.children) card.hidden = group !== 0 && +card.dataset.group !== group;
    };
    tabs.append(tab);
  }
}

const melamineSection = document.getElementById('melamine');
if (melamineSection) renderMelamine(melamineSection);
