// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><a href="index.html"><strong aria-hidden="true">1.</strong> 概况简介</a></li><li class="chapter-item expanded "><a href="note/index.html"><strong aria-hidden="true">2.</strong> 讲解提纲</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="note/the-earth.html"><strong aria-hidden="true">2.1.</strong> 地球厅 Gallery of the Earth</a></li><li class="chapter-item expanded "><a href="note/minerals-and-rocks.html"><strong aria-hidden="true">2.2.</strong> 矿物岩石厅 Gallery of minerals and rocks</a></li><li class="chapter-item expanded "><div><strong aria-hidden="true">2.3.</strong> 宝石厅 Gemstones</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">2.4.</strong> 史前生物厅 Gallery of prehistoric life</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">2.5.</strong> 万象几何 the geometry of nature</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">2.6.</strong> 为国找矿 无上光荣 - 新中国矿产勘查成就展</div></li></ol></li><li class="chapter-item expanded "><div><strong aria-hidden="true">3.</strong> 展馆庭院</div></li><li><ol class="section"><li class="chapter-item expanded "><div><strong aria-hidden="true">3.1.</strong> 李四光</div></li></ol></li><li class="chapter-item expanded "><div><strong aria-hidden="true">4.</strong> 地球厅 Gallery of the Earth</div></li><li><ol class="section"><li class="chapter-item expanded "><div><strong aria-hidden="true">4.1.</strong> 南丹陨石 Siderolite</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">4.2.</strong> 玻璃陨石 Tektite</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">4.3.</strong> 熔岩管</div></li></ol></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.</strong> 矿物岩石厅 Gallery of minerals and rocks</div></li><li><ol class="section"><li class="chapter-item expanded "><div><strong aria-hidden="true">5.1.</strong> 晶簇 Druse</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.2.</strong> 萤石 Fluorite</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.3.</strong> 方解石 Calcite</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.4.</strong> 蓝铜矿 Azulite</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.5.</strong> 孔雀石 Malachite</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.6.</strong> 冰洲石 Iceland Spar</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.7.</strong> 有孔虫灰岩 Foraminiferal limestone</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.8.</strong> 稀土矿物 Rare Earth Minerals</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.9.</strong> 石膏 Gypsum</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.10.</strong> 滑石 Talc</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.11.</strong> 刚玉 Corundum</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.12.</strong> 石英 Quariz</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.13.</strong> 水晶 Rock Crystal</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.14.</strong> 赤铁矿 Hematite</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.15.</strong> 电气石 Tourmaline</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.16.</strong> 方铅矿 Galena</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.17.</strong> 石墨</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.18.</strong> 金刚石</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.19.</strong> 双折射现象</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.20.</strong> 雌黄 Orpiment</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.21.</strong> 雄黄 Realgar</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.22.</strong> 辉锑矿 Stibnite</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.23.</strong> 重晶石 Barite</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.24.</strong> 白云石 Dolomite</div></li></ol></li><li class="chapter-item expanded "><div><strong aria-hidden="true">6.</strong> 宝石厅 Gemstones</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">7.</strong> 史前生物厅 Gallery of prehistoric life</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">8.</strong> 万象几何 the geometry of nature</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">9.</strong> 为国找矿 无上光荣 - 新中国矿产勘查成就展</div></li><li><ol class="section"><li class="chapter-item expanded "><div><strong aria-hidden="true">9.1.</strong> 岩芯</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">9.2.</strong> 稀土</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">9.3.</strong> “深海一号”半潜式生产储油平台</div></li></ol></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.</strong> 贝海拾珍 - 贝壳标本展</div></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);
