import{_ as n}from"./plugin-vue_export-helper-DlAUqK2U.js";import{c as a,d as e,o as i}from"./app-C5saRPSp.js";const l={};function p(t,s){return i(),a("div",null,s[0]||(s[0]=[e(`<h1 id="_2-2-git-基础-查看提交历史" tabindex="-1"><a class="header-anchor" href="#_2-2-git-基础-查看提交历史"><span>2.2 Git 基础 - 查看提交历史</span></a></h1><p>在提交了若干更新，又或者克隆了某个项目之后，你也许想回顾下提交历史。 完成这个任务最简单而又有效的工具是 git log 命令。</p><p>接下来的例子会用我专门用于演示的 simplegit 项目， 运行下面的命令获取该项目源代码：</p><p><code>git clone https://github.com/schacon/simplegit-progit</code></p><p>然后在此项目中运行 git log，应该会看到下面的输出：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ git log</span></span>
<span class="line"><span>commit ca82a6dff817ec66f44342007202690a93763949</span></span>
<span class="line"><span>Author: Scott Chacon </span></span>
<span class="line"><span>Date:   Mon Mar 17 21:52:11 2008 -0700</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    changed the version number</span></span>
<span class="line"><span></span></span>
<span class="line"><span>commit 085bb3bcb608e1e8451d4b2432f8ecbe6306e7e7</span></span>
<span class="line"><span>Author: Scott Chacon </span></span>
<span class="line"><span>Date:   Sat Mar 15 16:40:33 2008 -0700</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    removed unnecessary test</span></span>
<span class="line"><span></span></span>
<span class="line"><span>commit a11bef06a3f659402fe7563abf99ad00de2209e6</span></span>
<span class="line"><span>Author: Scott Chacon </span></span>
<span class="line"><span>Date:   Sat Mar 15 10:31:28 2008 -0700</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    first commit</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>默认不用任何参数的话，git log 会按提交时间列出所有的更新，最近的更新排在最上面。 正如你所看到的，这个命令会列出每个提交的 SHA-1 校验和、作者的名字和电子邮件地址、提交时间以及提交说明。</p><p>git log 有许多选项可以帮助你搜寻你所要找的提交， 接下来我们介绍些最常用的。</p><h3 id="每次提交差异" tabindex="-1"><a class="header-anchor" href="#每次提交差异"><span>每次提交差异</span></a></h3><p>一个常用的选项是 <code>-p</code>，用来显示每次提交的内容差异。</p><p>你也可以加上 <code>-2</code> 来仅显示最近两次提交：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ git log -p -2</span></span>
<span class="line"><span>commit ca82a6dff817ec66f44342007202690a93763949</span></span>
<span class="line"><span>Author: Scott Chacon </span></span>
<span class="line"><span>Date:   Mon Mar 17 21:52:11 2008 -0700</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    changed the version number</span></span>
<span class="line"><span></span></span>
<span class="line"><span>diff --git a/Rakefile b/Rakefile</span></span>
<span class="line"><span>index a874b73..8f94139 100644</span></span>
<span class="line"><span>--- a/Rakefile</span></span>
<span class="line"><span>+++ b/Rakefile</span></span>
<span class="line"><span>@@ -5,7 +5,7 @@ require &#39;rake/gempackagetask&#39;</span></span>
<span class="line"><span> spec = Gem::Specification.new do |s|</span></span>
<span class="line"><span>     s.platform  =   Gem::Platform::RUBY</span></span>
<span class="line"><span>     s.name      =   &quot;simplegit&quot;</span></span>
<span class="line"><span>-    s.version   =   &quot;0.1.0&quot;</span></span>
<span class="line"><span>+    s.version   =   &quot;0.1.1&quot;</span></span>
<span class="line"><span>     s.author    =   &quot;Scott Chacon&quot;</span></span>
<span class="line"><span>     s.email     =   &quot;schacon@gee-mail.com&quot;</span></span>
<span class="line"><span>     s.summary   =   &quot;A simple gem for using Git in Ruby code.&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>commit 085bb3bcb608e1e8451d4b2432f8ecbe6306e7e7</span></span>
<span class="line"><span>Author: Scott Chacon </span></span>
<span class="line"><span>Date:   Sat Mar 15 16:40:33 2008 -0700</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    removed unnecessary test</span></span>
<span class="line"><span></span></span>
<span class="line"><span>diff --git a/lib/simplegit.rb b/lib/simplegit.rb</span></span>
<span class="line"><span>index a0a60ae..47c6340 100644</span></span>
<span class="line"><span>--- a/lib/simplegit.rb</span></span>
<span class="line"><span>+++ b/lib/simplegit.rb</span></span>
<span class="line"><span>@@ -18,8 +18,3 @@ class SimpleGit</span></span>
<span class="line"><span>     end</span></span>
<span class="line"><span></span></span>
<span class="line"><span> end</span></span>
<span class="line"><span>-</span></span>
<span class="line"><span>-if $0 == __FILE__</span></span>
<span class="line"><span>-  git = SimpleGit.new</span></span>
<span class="line"><span>-  puts git.show</span></span>
<span class="line"><span>-end</span></span>
<span class="line"><span>\\ No newline at end of file</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="每次的提交状态" tabindex="-1"><a class="header-anchor" href="#每次的提交状态"><span>每次的提交状态</span></a></h3><p>该选项除了显示基本信息之外，还附带了每次 commit 的变化。 当进行代码审查，或者快速浏览某个搭档提交的 commit 所带来的变化的时候，这个参数就非常有用了。 你也可以为 git log 附带一系列的总结性选项。</p><p>比如说，如果你想看到每次提交的简略的统计信息，你可以使用 --stat 选项：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ git log --stat</span></span>
<span class="line"><span>commit ca82a6dff817ec66f44342007202690a93763949</span></span>
<span class="line"><span>Author: Scott Chacon </span></span>
<span class="line"><span>Date:   Mon Mar 17 21:52:11 2008 -0700</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    changed the version number</span></span>
<span class="line"><span></span></span>
<span class="line"><span> Rakefile | 2 +-</span></span>
<span class="line"><span> 1 file changed, 1 insertion(+), 1 deletion(-)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>commit 085bb3bcb608e1e8451d4b2432f8ecbe6306e7e7</span></span>
<span class="line"><span>Author: Scott Chacon </span></span>
<span class="line"><span>Date:   Sat Mar 15 16:40:33 2008 -0700</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    removed unnecessary test</span></span>
<span class="line"><span></span></span>
<span class="line"><span> lib/simplegit.rb | 5 -----</span></span>
<span class="line"><span> 1 file changed, 5 deletions(-)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>commit a11bef06a3f659402fe7563abf99ad00de2209e6</span></span>
<span class="line"><span>Author: Scott Chacon </span></span>
<span class="line"><span>Date:   Sat Mar 15 10:31:28 2008 -0700</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    first commit</span></span>
<span class="line"><span></span></span>
<span class="line"><span> README           |  6 ++++++</span></span>
<span class="line"><span> Rakefile         | 23 +++++++++++++++++++++++</span></span>
<span class="line"><span> lib/simplegit.rb | 25 +++++++++++++++++++++++++</span></span>
<span class="line"><span> 3 files changed, 54 insertions(+)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>正如你所看到的，--stat 选项在每次提交的下面列出所有被修改过的文件、有多少文件被修改了以及被修改过的文件的哪些行被移除或是添加了。 在每次提交的最后还有一个总结。</p><h3 id="换一种显示方式" tabindex="-1"><a class="header-anchor" href="#换一种显示方式"><span>换一种显示方式</span></a></h3><p>另外一个常用的选项是 --pretty。 这个选项可以指定使用不同于默认格式的方式展示提交历史。 这个选项有一些内建的子选项供你使用。 比如用 oneline 将每个提交放在一行显示，查看的提交数很大时非常有用。 另外还有 short，full 和 fuller 可以用，展示的信息或多或少有些不同，请自己动手实践一下看看效果如何。</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ git log --pretty=oneline</span></span>
<span class="line"><span>ca82a6dff817ec66f44342007202690a93763949 changed the version number</span></span>
<span class="line"><span>085bb3bcb608e1e8451d4b2432f8ecbe6306e7e7 removed unnecessary test</span></span>
<span class="line"><span>a11bef06a3f659402fe7563abf99ad00de2209e6 first commit</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>但最有意思的是 format，可以定制要显示的记录格式。 这样的输出对后期提取分析格外有用 — 因为你知道输出的格式不会随着 Git 的更新而发生改变：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ git log --pretty=format:&quot;%h - %an, %ar : %s&quot;</span></span>
<span class="line"><span>ca82a6d - Scott Chacon, 6 years ago : changed the version number</span></span>
<span class="line"><span>085bb3b - Scott Chacon, 6 years ago : removed unnecessary test</span></span>
<span class="line"><span>a11bef0 - Scott Chacon, 6 years ago : first commit</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>git log --pretty=format 常用的选项，可以查阅手册。</p><p>你一定奇怪 作者 和 提交者 之间究竟有何差别， 其实作者指的是实际作出修改的人，提交者指的是最后将此工作成果提交到仓库的人。 所以，当你为某个项目发布补丁，然后某个核心成员将你的补丁并入项目时，你就是作者，而那个核心成员就是提交者。 我们会在 分布式 Git 再详细介绍两者之间的细微差别。</p><p>当 oneline 或 format 与另一个 log 选项 --graph 结合使用时尤其有用。</p><p>这个选项添加了一些ASCII字符串来形象地展示你的分支、合并历史：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ git log --pretty=format:&quot;%h %s&quot; --graph</span></span>
<span class="line"><span>* 2d3acf9 ignore errors from SIGCHLD on trap</span></span>
<span class="line"><span>*  5e3ee11 Merge branch &#39;master&#39; of git://github.com/dustin/grit</span></span>
<span class="line"><span>|\\</span></span>
<span class="line"><span>| * 420eac9 Added a method for getting the current branch.</span></span>
<span class="line"><span>* | 30e367c timeout code and tests</span></span>
<span class="line"><span>* | 5a09431 add timeout protection to grit</span></span>
<span class="line"><span>* | e1193f8 support for heads with slashes in them</span></span>
<span class="line"><span>|/</span></span>
<span class="line"><span>* d6016bc require time for xmlschema</span></span>
<span class="line"><span>*  11d191e Merge branch &#39;defunkt&#39; into local</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>这种输出类型会在我们下一章学完分支与合并以后变得更加有趣。</p><h2 id="常见选项" tabindex="-1"><a class="header-anchor" href="#常见选项"><span>常见选项</span></a></h2><p>以上只是简单介绍了一些 git log 命令支持的选项。</p><p>git log 的常用选项 列出了我们目前涉及到的和没涉及到的选项，以及它们是如何影响 log 命令的输出的：</p><p>选项 说明</p><p>-p 按补丁格式显示每个更新之间的差异。</p><p>--stat 显示每次更新的文件修改统计信息。</p><p>--shortstat 只显示 --stat 中最后的行数修改添加移除统计。</p><p>--name-only 仅在提交信息后显示已修改的文件清单。</p><p>--name-status 显示新增、修改、删除的文件清单。</p><p>--abbrev-commit 仅显示 SHA-1 的前几个字符，而非所有的 40 个字符。</p><p>--relative-date 使用较短的相对时间显示（比如，“2 weeks ago”）。</p><p>--graph 显示 ASCII 图形表示的分支合并历史。</p><p>--pretty 使用其他格式显示历史提交信息。可用的选项包括 oneline，short，full，fuller 和 format（后跟指定格式）。</p><h1 id="限制输出长度" tabindex="-1"><a class="header-anchor" href="#限制输出长度"><span>限制输出长度</span></a></h1><p>除了定制输出格式的选项之外，git log 还有许多非常实用的限制输出长度的选项，也就是只输出部分提交信息。</p><p>之前你已经看到过 -2 了，它只显示最近的两条提交， 实际上，这是 <code>-</code> 选项的写法，其中的 n 可以是任何整数，表示仅显示最近的若干条提交。 不过实践中我们是不太用这个选项的，Git 在输出所有提交时会自动调用分页程序，所以你一次只会看到一页的内容。</p><p>另外还有按照时间作限制的选项，比如 --since 和 --until 也很有用。</p><p>例如，下面的命令列出所有最近两周内的提交：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ git log --since=2.weeks</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>这个命令可以在多种格式下工作，比如说具体的某一天 &quot;2008-01-15&quot;，或者是相对地多久以前 &quot;2 years 1 day 3 minutes ago&quot;。</p><p>还可以给出若干搜索条件，列出符合的提交。 用 --author 选项显示指定作者的提交，用 --grep 选项搜索提交说明中的关键字。 （请注意，如果要得到同时满足这两个选项搜索条件的提交，就必须用 --all-match 选项。否则，满足任意一个条件的提交都会被匹配出来）</p><p>另一个非常有用的筛选选项是 -S，可以列出那些添加或移除了某些字符串的提交。 比如说，你想找出添加或移除了某一个特定函数的引用的提交，你可以这样使用：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ git log -Sfunction_name</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>最后一个很实用的 git log 选项是路径（path）， 如果只关心某些文件或者目录的历史提交，可以在 git log 选项的最后指定它们的路径。 因为是放在最后位置上的选项，所以用两个短划线（--）隔开之前的选项和后面限定的路径名。</p><p>在 限制 git log 输出的选项 中列出了常用的选项</p><h2 id="table-3-限制-git-log-输出的选项" tabindex="-1"><a class="header-anchor" href="#table-3-限制-git-log-输出的选项"><span>Table 3. 限制 git log 输出的选项</span></a></h2><p>选项 说明</p><p>-(n) 仅显示最近的 n 条提交</p><p>--since, --after 仅显示指定时间之后的提交。</p><p>--until, --before 仅显示指定时间之前的提交。</p><p>--author 仅显示指定作者相关的提交。</p><p>--committer 仅显示指定提交者相关的提交。</p><p>--grep 仅显示含指定关键字的提交</p><p>-S 仅显示添加或移除了某个关键字的提交</p><p>来看一个实际的例子，如果要查看 Git 仓库中，2008 年 10 月期间，Junio Hamano 提交的但未合并的测试文件，可以用下面的查询命令：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>$ git log --pretty=&quot;%h - %s&quot; --author=gitster --since=&quot;2008-10-01&quot; \\</span></span>
<span class="line"><span>   --before=&quot;2008-11-01&quot; --no-merges -- t/</span></span>
<span class="line"><span>5610e3b - Fix testcase failure when extended attributes are in use</span></span>
<span class="line"><span>acd3b9e - Enhance hold_lock_file_for_{update,append}() API</span></span>
<span class="line"><span>f563754 - demonstrate breakage of detached checkout with symbolic link HEAD</span></span>
<span class="line"><span>d1a43f2 - reset --hard/read-tree --reset -u: remove unmerged new paths</span></span>
<span class="line"><span>51a94af - Fix &quot;checkout --track -b newbranch&quot; on detached HEAD</span></span>
<span class="line"><span>b0ad11e - pull: allow &quot;git pull origin $something:$current_branch&quot; into an unborn branch</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>在近 40000 条提交中，上面的输出仅列出了符合条件的 6 条记录。</p><h1 id="参考资料" tabindex="-1"><a class="header-anchor" href="#参考资料"><span>参考资料</span></a></h1><p><a href="https://git-scm.com/book/zh/v2/%E8%B5%B7%E6%AD%A5-%E5%85%B3%E4%BA%8E%E7%89%88%E6%9C%AC%E6%8E%A7%E5%88%B6" target="_blank" rel="noopener noreferrer">git 官方 pro git</a></p>`,67)]))}const r=n(l,[["render",p]]),o=JSON.parse('{"path":"/posts/Git/2019-01-17-git-0203-base-commit-history.html","title":"Git 基础之提交历史-2.3","lang":"zh-CN","frontmatter":{"title":"Git 基础之提交历史-2.3","date":"2019-01-17T00:00:00.000Z","categories":["Git"],"tags":["git","devops","git-learn","git-topic","sh"],"published":true,"excerpt":"Git 基础之提交历史-2.3","description":"2.2 Git 基础 - 查看提交历史 在提交了若干更新，又或者克隆了某个项目之后，你也许想回顾下提交历史。 完成这个任务最简单而又有效的工具是 git log 命令。 接下来的例子会用我专门用于演示的 simplegit 项目， 运行下面的命令获取该项目源代码： git clone https://github.com/schacon/simpleg...","head":[["meta",{"property":"og:url","content":"https://houbb.github.io/blog-devops/posts/Git/2019-01-17-git-0203-base-commit-history.html"}],["meta",{"property":"og:site_name","content":"老马啸西风"}],["meta",{"property":"og:title","content":"Git 基础之提交历史-2.3"}],["meta",{"property":"og:description","content":"2.2 Git 基础 - 查看提交历史 在提交了若干更新，又或者克隆了某个项目之后，你也许想回顾下提交历史。 完成这个任务最简单而又有效的工具是 git log 命令。 接下来的例子会用我专门用于演示的 simplegit 项目， 运行下面的命令获取该项目源代码： git clone https://github.com/schacon/simpleg..."}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:locale","content":"zh-CN"}],["meta",{"property":"og:updated_time","content":"2025-08-22T03:56:27.000Z"}],["meta",{"property":"article:tag","content":"git"}],["meta",{"property":"article:tag","content":"devops"}],["meta",{"property":"article:tag","content":"git-learn"}],["meta",{"property":"article:tag","content":"git-topic"}],["meta",{"property":"article:tag","content":"sh"}],["meta",{"property":"article:published_time","content":"2019-01-17T00:00:00.000Z"}],["meta",{"property":"article:modified_time","content":"2025-08-22T03:56:27.000Z"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Article\\",\\"headline\\":\\"Git 基础之提交历史-2.3\\",\\"image\\":[\\"\\"],\\"datePublished\\":\\"2019-01-17T00:00:00.000Z\\",\\"dateModified\\":\\"2025-08-22T03:56:27.000Z\\",\\"author\\":[{\\"@type\\":\\"Person\\",\\"name\\":\\"老马啸西风\\",\\"url\\":\\"https://houbb.github.io\\"}]}"]]},"git":{"createdTime":1755834987000,"updatedTime":1755834987000,"contributors":[{"name":"binbin.hou","username":"","email":"binbin.hou@huifu.com","commits":1}]},"readingTime":{"minutes":7.84,"words":2352},"filePathRelative":"posts/Git/2019-01-17-git-0203-base-commit-history.md","localizedDate":"2019年1月17日","autoDesc":true}');export{r as comp,o as data};
