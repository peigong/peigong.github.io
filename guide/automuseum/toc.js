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
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><a href="index.html"><strong aria-hidden="true">1.</strong> 概况简介</a></li><li class="chapter-item expanded "><a href="note/index.html"><strong aria-hidden="true">2.</strong> 讲解提纲</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="note/innovation.html"><strong aria-hidden="true">2.1.</strong> 创造馆 Hall of Innovation</a></li><li class="chapter-item expanded "><a href="note/development.html"><strong aria-hidden="true">2.2.</strong> 进步馆 Hall of Development</a></li><li class="chapter-item expanded "><a href="note/future.html"><strong aria-hidden="true">2.3.</strong> 未来馆 Hall of Futrue</a></li></ol></li><li class="chapter-item expanded "><a href="collection/index.html"><strong aria-hidden="true">3.</strong> 藏品精选</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="collection/collection-1.html"><strong aria-hidden="true">3.1.</strong> 大众甲壳虫汽车（1959年）</a></li><li class="chapter-item expanded "><a href="collection/collection-2.html"><strong aria-hidden="true">3.2.</strong> 老照片背后的故事——清华大学微型汽车的研制历程</a></li><li class="chapter-item expanded "><a href="collection/collection-3.html"><strong aria-hidden="true">3.3.</strong> 美国福特A型汽车（1929年）</a></li><li class="chapter-item expanded "><a href="collection/collection-4.html"><strong aria-hidden="true">3.4.</strong> 美国福特T型汽车（1927年）</a></li><li class="chapter-item expanded "><a href="collection/collection-5.html"><strong aria-hidden="true">3.5.</strong> 法国雪铁龙5HP汽车（1925年）</a></li><li class="chapter-item expanded "><a href="collection/collection-6.html"><strong aria-hidden="true">3.6.</strong> 美国奥兹莫比尔R型汽车（1902年）</a></li><li class="chapter-item expanded "><a href="collection/collection-7.html"><strong aria-hidden="true">3.7.</strong> 凤凰涅槃：上海牌轿车的发展历程</a></li><li class="chapter-item expanded "><a href="collection/collection-8.html"><strong aria-hidden="true">3.8.</strong> 从“追光”到“发光”，看这些藏品车里蕴含的奋斗与荣光</a></li><li class="chapter-item expanded "><a href="collection/collection-9.html"><strong aria-hidden="true">3.9.</strong> 时代记忆——中国木炭汽车</a></li><li class="chapter-item expanded "><a href="collection/collection-10.html"><strong aria-hidden="true">3.10.</strong> 馆藏故事 | 搪瓷缸里的岁月记忆</a></li></ol></li><li class="chapter-item expanded "><a href="innovation/index.html"><strong aria-hidden="true">4.</strong> 创造馆 Hall of Innovation</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="innovation/XIAOMI-YU7-GT.html"><strong aria-hidden="true">4.1.</strong> 小米YU7 GT</a></li></ol></li><li class="chapter-item expanded "><a href="development/index.html"><strong aria-hidden="true">5.</strong> 进步馆 Hall of Development</a></li><li><ol class="section"><li class="chapter-item expanded "><div><strong aria-hidden="true">5.1.</strong> 往复式蒸汽机</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.2.</strong> 蒸汽轮机</div></li><li class="chapter-item expanded "><a href="development/carburetor-engine.html"><strong aria-hidden="true">5.3.</strong> 化油器式发动机</a></li><li class="chapter-item expanded "><a href="development/Electronic-Fuel-Injection.html"><strong aria-hidden="true">5.4.</strong> 电喷(电脉冲发动机)</a></li><li class="chapter-item expanded "><a href="development/Common-Rail.html"><strong aria-hidden="true">5.5.</strong> 高压共轨电喷发动机</a></li><li class="chapter-item expanded "><a href="development/Triangle-rotating-piston-engine.html"><strong aria-hidden="true">5.6.</strong> 三角旋转活塞发动机</a></li><li class="chapter-item expanded "><a href="development/in-line-engine.html"><strong aria-hidden="true">5.7.</strong> 直列式内燃机</a></li><li class="chapter-item expanded "><a href="development/V-type-engine.html"><strong aria-hidden="true">5.8.</strong> V型发动机</a></li><li class="chapter-item expanded "><a href="development/Horizontally-opposed-engine.html"><strong aria-hidden="true">5.9.</strong> 水平对置发动机</a></li><li class="chapter-item expanded "><a href="development/Air-Suspension-System.html"><strong aria-hidden="true">5.10.</strong> 空气悬挂系统</a></li><li class="chapter-item expanded "><a href="development/wind-tunnel.html"><strong aria-hidden="true">5.11.</strong> 风洞</a></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.12.</strong> 雷诺数</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.13.</strong> 拉瓦尔喷管</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.14.</strong> 激波管</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.15.</strong> 等熵线</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.16.</strong> 三点式安全带</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.17.</strong> 热融胎</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.18.</strong> F1汽车大赛</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.19.</strong> 勒芒24小时耐力赛</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.20.</strong> 格拉纳达－达喀尔拉力赛</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.21.</strong> 印第车赛</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.22.</strong> 世界拉力锦标赛</div></li></ol></li><li class="chapter-item expanded "><a href="future/index.html"><strong aria-hidden="true">6.</strong> 未来馆 Hall of Futrue</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="future/Hydrogen-Fuel-Cell.html"><strong aria-hidden="true">6.1.</strong> 氢燃料电池</a></li><li class="chapter-item expanded "><a href="future/Taxonomy-of-driving-automation-for-vehicles.html"><strong aria-hidden="true">6.2.</strong> 汽车驾驶自动化分级</a></li></ol></li><li class="chapter-item expanded "><div><strong aria-hidden="true">7.</strong> 中国汽车工业经典藏品车</div></li><li><ol class="section"><li class="chapter-item expanded "><div><strong aria-hidden="true">7.1.</strong> 红旗牌CA72</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">7.2.</strong> 苏联吉斯110汽车（1949年）</div></li></ol></li><li class="chapter-item expanded "><div><strong aria-hidden="true">8.</strong> 追光逐影 - 银幕中的汽车主题展</div></li><li><ol class="section"><li class="chapter-item expanded "><div><strong aria-hidden="true">8.1.</strong> 解放牌CA1中型载货车</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">8.2.</strong> 东风牌CA71</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">8.3.</strong> 东风牌EQ240</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">8.4.</strong> 红旗牌CA770</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">8.5.</strong> 上海牌SH760A</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">8.6.</strong> 北京BJ212</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">8.7.</strong> 北京BJ40</div></li></ol></li><li class="chapter-item expanded "><div><strong aria-hidden="true">9.</strong> 汽车文化</div></li><li><ol class="section"><li class="chapter-item expanded "><a href="culture/culture-1.html"><strong aria-hidden="true">9.1.</strong> 从八百里加急到同城闪送——说说“快递”的前世今生</a></li><li class="chapter-item expanded "><a href="culture/culture-2.html"><strong aria-hidden="true">9.2.</strong> 古代车马的历史辙印</a></li><li class="chapter-item expanded "><a href="culture/culture-3.html"><strong aria-hidden="true">9.3.</strong> 一项战略举措——我国首部汽车工业产业政策</a></li><li class="chapter-item expanded "><a href="culture/culture-4.html"><strong aria-hidden="true">9.4.</strong> 第二汽车制造厂建设记忆</a></li><li class="chapter-item expanded "><a href="culture/culture-5.html"><strong aria-hidden="true">9.5.</strong> 世界第一次穿越大陆的赛事——1907年北京-巴黎汽车拉力大赛</a></li><li class="chapter-item expanded "><a href="culture/culture-6.html"><strong aria-hidden="true">9.6.</strong> 为祖国而学习——第一汽车制造厂519名实习生赴苏联实习</a></li></ol></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.</strong> 汽车人物</div></li><li><ol class="section"><li class="chapter-item expanded "><a href="celebrities/Nicolas-Joseph-Cugnot.html"><strong aria-hidden="true">10.1.</strong> 尼古拉斯•约瑟夫•库诺</a></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.2.</strong> 卡尔•本茨</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.3.</strong> 贝尔塔（贝莎）•本茨</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.4.</strong> 戈特利布•戴姆勒（1834–1900）</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.5.</strong> 威廉•迈巴赫</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.6.</strong> 亨利•福特</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.7.</strong> 亨利•利兰</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.8.</strong> 费迪南•波尔舍（保时捷）</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.9.</strong> 哈利•厄尔(Harley Earl)</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.10.</strong> 饶斌</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.11.</strong> 郭力</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.12.</strong> 孟少农</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.13.</strong> 雷锋</div></li></ol></li><li class="chapter-item expanded "><div><strong aria-hidden="true">11.</strong> 参考资料</div></li><li><ol class="section"><li class="chapter-item expanded "><a href="referrence/engine.html"><strong aria-hidden="true">11.1.</strong> 深度看展览之动力的变革</a></li><li class="chapter-item expanded "><a href="referrence/AI/left-right.html"><strong aria-hidden="true">11.2.</strong> 左舵车和右舵车</a></li><li class="chapter-item expanded "><a href="referrence/AI/benz.html"><strong aria-hidden="true">11.3.</strong> 奔驰汽车的创始人夫妇</a></li><li class="chapter-item expanded "><a href="referrence/AI/Cadillac-and-Ford.html"><strong aria-hidden="true">11.4.</strong> 凯迪拉克和福特</a></li><li class="chapter-item expanded "><a href="referrence/AI/Ferdinand-Porsche.html"><strong aria-hidden="true">11.5.</strong> 汽车设计师波尔舍和保时捷</a></li><li class="chapter-item expanded "><a href="referrence/AI/BMW.html"><strong aria-hidden="true">11.6.</strong> 宝马品牌的历史沿革</a></li><li class="chapter-item expanded "><a href="referrence/AI/xk120.html"><strong aria-hidden="true">11.7.</strong> 英国捷豹XK120汽车的发动机</a></li><li class="chapter-item expanded "><a href="referrence/AI/wind-tunnel.html"><strong aria-hidden="true">11.8.</strong> 风洞实验中的气流液化</a></li></ol></li></ol>';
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
