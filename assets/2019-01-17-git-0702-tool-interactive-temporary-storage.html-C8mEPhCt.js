import{_ as n}from"./plugin-vue_export-helper-DlAUqK2U.js";import{c as a,d as i,o as e}from"./app-C5saRPSp.js";const l={};function p(t,s){return e(),a("div",null,s[0]||(s[0]=[i(`<h1 id="_7-2-git-工具-交互式暂存" tabindex="-1"><a class="header-anchor" href="#_7-2-git-工具-交互式暂存"><span>7.2 Git 工具 - 交互式暂存</span></a></h1><p>Git 自带的一些脚本可以使在命令行下工作更容易。 本节的几个交互命令可以帮助你将文件的特定部分组合成提交。</p><p>当你修改一组文件后，希望这些改动能放到若干提交而不是混杂在一起成为一个提交时，这几个工具会非常有用。 通过这种方式，可以确保提交是逻辑上独立的变更集，同时也会使其他开发者在与你工作时很容易地审核。</p><p>如果运行 git add 时使用 -i 或者 --interactive 选项，Git 将会进入一个交互式终端模式，显示类似下面的东西：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ git add -i</span></span>
<span class="line"><span>           staged     unstaged path</span></span>
<span class="line"><span>  1:    unchanged        +0/-1 TODO</span></span>
<span class="line"><span>  2:    unchanged        +1/-1 index.html</span></span>
<span class="line"><span>  3:    unchanged        +5/-1 lib/simplegit.rb</span></span>
<span class="line"><span></span></span>
<span class="line"><span>*** Commands ***</span></span>
<span class="line"><span>  1: status     2: update      3: revert     4: add untracked</span></span>
<span class="line"><span>  5: patch      6: diff        7: quit       8: help</span></span>
<span class="line"><span>What now&gt;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>可以看到这个命令以非常不同的视图显示了暂存区 - 基本上与 git status 是相同的信息，但是更简明扼要一些。 它将暂存的修改列在左侧，未暂存的修改列在右侧。</p><p>在这块区域后是命令区域。 在这里你可以做一些工作，包括暂存文件、取消暂存文件、暂存文件的一部分、添加未被追踪的文件、查看暂存内容的区别。</p><h1 id="暂存与取消暂存文件" tabindex="-1"><a class="header-anchor" href="#暂存与取消暂存文件"><span>暂存与取消暂存文件</span></a></h1><p>如果在 What now&gt; 提示符后键入 2 或 u，脚本将会提示想要暂存哪个文件：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>What now&gt; 2</span></span>
<span class="line"><span>           staged     unstaged path</span></span>
<span class="line"><span>  1:    unchanged        +0/-1 TODO</span></span>
<span class="line"><span>  2:    unchanged        +1/-1 index.html</span></span>
<span class="line"><span>  3:    unchanged        +5/-1 lib/simplegit.rb</span></span>
<span class="line"><span>Update&gt;&gt;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>要暂存 TODO 与 index.html 文件，可以输入数字：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>Update&gt;&gt; 1,2</span></span>
<span class="line"><span>           staged     unstaged path</span></span>
<span class="line"><span>* 1:    unchanged        +0/-1 TODO</span></span>
<span class="line"><span>* 2:    unchanged        +1/-1 index.html</span></span>
<span class="line"><span>  3:    unchanged        +5/-1 lib/simplegit.rb</span></span>
<span class="line"><span>Update&gt;&gt;</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>每个文件前面的 * 意味着选中的文件将会被暂存。</p><p>如果在 Update&gt;&gt; 提示符后不输入任何东西并直接按回车，Git 将会暂存之前选择的文件：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>Update&gt;&gt;</span></span>
<span class="line"><span>updated 2 paths</span></span>
<span class="line"><span></span></span>
<span class="line"><span>*** Commands ***</span></span>
<span class="line"><span>  1: status     2: update      3: revert     4: add untracked</span></span>
<span class="line"><span>  5: patch      6: diff        7: quit       8: help</span></span>
<span class="line"><span>What now&gt; 1</span></span>
<span class="line"><span>           staged     unstaged path</span></span>
<span class="line"><span>  1:        +0/-1      nothing TODO</span></span>
<span class="line"><span>  2:        +1/-1      nothing index.html</span></span>
<span class="line"><span>  3:    unchanged        +5/-1 lib/simplegit.rb</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>现在可以看到 TODO 与 index.html 文件已经被暂存而 simplegit.rb 文件还未被暂存。 如果这时想要取消暂存 TODO 文件，使用 3 或 r（撤消）选项：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>*** Commands ***</span></span>
<span class="line"><span>  1: status     2: update      3: revert     4: add untracked</span></span>
<span class="line"><span>  5: patch      6: diff        7: quit       8: help</span></span>
<span class="line"><span>What now&gt; 3</span></span>
<span class="line"><span>           staged     unstaged path</span></span>
<span class="line"><span>  1:        +0/-1      nothing TODO</span></span>
<span class="line"><span>  2:        +1/-1      nothing index.html</span></span>
<span class="line"><span>  3:    unchanged        +5/-1 lib/simplegit.rb</span></span>
<span class="line"><span>Revert&gt;&gt; 1</span></span>
<span class="line"><span>           staged     unstaged path</span></span>
<span class="line"><span>* 1:        +0/-1      nothing TODO</span></span>
<span class="line"><span>  2:        +1/-1      nothing index.html</span></span>
<span class="line"><span>  3:    unchanged        +5/-1 lib/simplegit.rb</span></span>
<span class="line"><span>Revert&gt;&gt; [enter]</span></span>
<span class="line"><span>reverted one path</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>再次查看 Git 状态，可以看到已经取消暂存 TODO 文件：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>*** Commands ***</span></span>
<span class="line"><span>  1: status     2: update      3: revert     4: add untracked</span></span>
<span class="line"><span>  5: patch      6: diff        7: quit       8: help</span></span>
<span class="line"><span>What now&gt; 1</span></span>
<span class="line"><span>           staged     unstaged path</span></span>
<span class="line"><span>  1:    unchanged        +0/-1 TODO</span></span>
<span class="line"><span>  2:        +1/-1      nothing index.html</span></span>
<span class="line"><span>  3:    unchanged        +5/-1 lib/simplegit.rb</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>如果想要查看已暂存内容的区别，可以使用 6 或 d（区别）命令。 它会显示暂存文件的一个列表，可以从中选择想要查看的暂存区别。 这跟你在命令行指定 git diff --cached 非常相似：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>*** Commands ***</span></span>
<span class="line"><span>  1: status     2: update      3: revert     4: add untracked</span></span>
<span class="line"><span>  5: patch      6: diff        7: quit       8: help</span></span>
<span class="line"><span>What now&gt; 6</span></span>
<span class="line"><span>           staged     unstaged path</span></span>
<span class="line"><span>  1:        +1/-1      nothing index.html</span></span>
<span class="line"><span>Review diff&gt;&gt; 1</span></span>
<span class="line"><span>diff --git a/index.html b/index.html</span></span>
<span class="line"><span>index 4d07108..4335f49 100644</span></span>
<span class="line"><span>--- a/index.html</span></span>
<span class="line"><span>+++ b/index.html</span></span>
<span class="line"><span>@@ -16,7 +16,7 @@ Date Finder</span></span>
<span class="line"><span></span></span>
<span class="line"><span> ...</span></span>
<span class="line"><span></span></span>
<span class="line"><span>-contact : support@github.com</span></span>
<span class="line"><span>+contact : email.support@github.com</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>通过这些基本命令，可以使用交互式添加模式来轻松地处理暂存区。</p><h1 id="暂存补丁" tabindex="-1"><a class="header-anchor" href="#暂存补丁"><span>暂存补丁</span></a></h1><p>Git 也可以暂存文件的特定部分。</p><p>例如，如果在 simplegit.rb 文件中做了两处修改，但只想要暂存其中的一个而不是另一个，Git 会帮你轻松地完成。</p><p>从交互式提示符中，输入 5 或 p（补丁）。 Git 会询问你想要部分暂存哪些文件；然后，对已选择文件的每一个部分，它都会一个个地显示文件区别并询问你是否想要暂存它们：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>diff --git a/lib/simplegit.rb b/lib/simplegit.rb</span></span>
<span class="line"><span>index dd5ecc4..57399e0 100644</span></span>
<span class="line"><span>--- a/lib/simplegit.rb</span></span>
<span class="line"><span>+++ b/lib/simplegit.rb</span></span>
<span class="line"><span>@@ -22,7 +22,7 @@ class SimpleGit</span></span>
<span class="line"><span>   end</span></span>
<span class="line"><span></span></span>
<span class="line"><span>   def log(treeish = &#39;master&#39;)</span></span>
<span class="line"><span>-    command(&quot;git log -n 25 #{treeish}&quot;)</span></span>
<span class="line"><span>+    command(&quot;git log -n 30 #{treeish}&quot;)</span></span>
<span class="line"><span>   end</span></span>
<span class="line"><span></span></span>
<span class="line"><span>   def blame(path)</span></span>
<span class="line"><span>Stage this hunk [y,n,a,d,/,j,J,g,e,?]?</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>这时有很多选项。 输入 ? 显示所有可以使用的命令列表：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>Stage this hunk [y,n,a,d,/,j,J,g,e,?]? ?</span></span>
<span class="line"><span>y - stage this hunk</span></span>
<span class="line"><span>n - do not stage this hunk</span></span>
<span class="line"><span>a - stage this and all the remaining hunks in the file</span></span>
<span class="line"><span>d - do not stage this hunk nor any of the remaining hunks in the file</span></span>
<span class="line"><span>g - select a hunk to go to</span></span>
<span class="line"><span>/ - search for a hunk matching the given regex</span></span>
<span class="line"><span>j - leave this hunk undecided, see next undecided hunk</span></span>
<span class="line"><span>J - leave this hunk undecided, see next hunk</span></span>
<span class="line"><span>k - leave this hunk undecided, see previous undecided hunk</span></span>
<span class="line"><span>K - leave this hunk undecided, see previous hunk</span></span>
<span class="line"><span>s - split the current hunk into smaller hunks</span></span>
<span class="line"><span>e - manually edit the current hunk</span></span>
<span class="line"><span>? - print help</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>通常情况下可以输入 y 或 n 来选择是否要暂存每一个区块，当然，暂存特定文件中的所有部分或为之后的选择跳过一个区块也是非常有用的。 如果你只暂存文件的一部分，状态输出可能会像下面这样：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>What now&gt; 1</span></span>
<span class="line"><span>           staged     unstaged path</span></span>
<span class="line"><span>  1:    unchanged        +0/-1 TODO</span></span>
<span class="line"><span>  2:        +1/-1      nothing index.html</span></span>
<span class="line"><span>  3:        +1/-1        +4/-0 lib/simplegit.rb</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>simplegit.rb 文件的状态很有趣。 它显示出若干行被暂存与若干行未被暂存。 已经部分地暂存了这个文件。 在这时，可以退出交互式添加脚本并且运行 git commit 来提交部分暂存的文件。</p><p>也可以不必在交互式添加模式中做部分文件暂存 - 可以在命令行中使用 git add -p 或 git add --patch 来启动同样的脚本。</p><p>更进一步地，可以使用 reset --patch 命令的补丁模式来部分重置文件，通过 checkout --patch 命令来部分检出文件与 stash save --patch 命令来部分暂存文件。 我们将会在接触这些命令的高级使用方法时了解更多详细信息。</p><h1 id="参考资料" tabindex="-1"><a class="header-anchor" href="#参考资料"><span>参考资料</span></a></h1><p><a href="https://git-scm.com/book/zh/v2/Git-%E5%B7%A5%E5%85%B7-%E4%BA%A4%E4%BA%92%E5%BC%8F%E6%9A%82%E5%AD%98" target="_blank" rel="noopener noreferrer">https://git-scm.com/book/zh/v2/Git-工具-交互式暂存</a></p>`,36)]))}const r=n(l,[["render",p]]),h=JSON.parse('{"path":"/posts/Git/2019-01-17-git-0702-tool-interactive-temporary-storage.html","title":"Git 工具之交互式暂存-7.2","lang":"zh-CN","frontmatter":{"title":"Git 工具之交互式暂存-7.2","date":"2019-01-17T00:00:00.000Z","categories":["Git"],"tags":["git","devops","git-learn","git-topic","sh"],"published":true,"excerpt":"Git 工具之交互式暂存-7.2","description":"7.2 Git 工具 - 交互式暂存 Git 自带的一些脚本可以使在命令行下工作更容易。 本节的几个交互命令可以帮助你将文件的特定部分组合成提交。 当你修改一组文件后，希望这些改动能放到若干提交而不是混杂在一起成为一个提交时，这几个工具会非常有用。 通过这种方式，可以确保提交是逻辑上独立的变更集，同时也会使其他开发者在与你工作时很容易地审核。 如果运行...","head":[["meta",{"property":"og:url","content":"https://houbb.github.io/blog-devops/posts/Git/2019-01-17-git-0702-tool-interactive-temporary-storage.html"}],["meta",{"property":"og:site_name","content":"老马啸西风"}],["meta",{"property":"og:title","content":"Git 工具之交互式暂存-7.2"}],["meta",{"property":"og:description","content":"7.2 Git 工具 - 交互式暂存 Git 自带的一些脚本可以使在命令行下工作更容易。 本节的几个交互命令可以帮助你将文件的特定部分组合成提交。 当你修改一组文件后，希望这些改动能放到若干提交而不是混杂在一起成为一个提交时，这几个工具会非常有用。 通过这种方式，可以确保提交是逻辑上独立的变更集，同时也会使其他开发者在与你工作时很容易地审核。 如果运行..."}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:locale","content":"zh-CN"}],["meta",{"property":"og:updated_time","content":"2025-08-22T03:56:27.000Z"}],["meta",{"property":"article:tag","content":"git"}],["meta",{"property":"article:tag","content":"devops"}],["meta",{"property":"article:tag","content":"git-learn"}],["meta",{"property":"article:tag","content":"git-topic"}],["meta",{"property":"article:tag","content":"sh"}],["meta",{"property":"article:published_time","content":"2019-01-17T00:00:00.000Z"}],["meta",{"property":"article:modified_time","content":"2025-08-22T03:56:27.000Z"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Article\\",\\"headline\\":\\"Git 工具之交互式暂存-7.2\\",\\"image\\":[\\"\\"],\\"datePublished\\":\\"2019-01-17T00:00:00.000Z\\",\\"dateModified\\":\\"2025-08-22T03:56:27.000Z\\",\\"author\\":[{\\"@type\\":\\"Person\\",\\"name\\":\\"老马啸西风\\",\\"url\\":\\"https://houbb.github.io\\"}]}"]]},"git":{"createdTime":1755834987000,"updatedTime":1755834987000,"contributors":[{"name":"binbin.hou","username":"","email":"binbin.hou@huifu.com","commits":1}]},"readingTime":{"minutes":5.18,"words":1554},"filePathRelative":"posts/Git/2019-01-17-git-0702-tool-interactive-temporary-storage.md","localizedDate":"2019年1月17日","autoDesc":true}');export{r as comp,h as data};
