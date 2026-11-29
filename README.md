# -<!DOCTYPE html>
<html lang="ar" dir="rtl" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>بصيرة AI | مستكشف المعرفة ومُهندس الأفكار</title>
    
    <!-- الخطوط العربية: Cairo & Tajawal -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet">
    
    <!-- مكتبة الأيقونات Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>
    
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Cairo', 'Tajawal', 'sans-serif'],
                    },
                    colors: {
                        navy: {
                            800: '#111c33',
                            900: '#0a1122',
                            950: '#060a14',
                        },
                        gold: {
                            400: '#fbbf24',
                            500: '#f59e0b',
                            600: '#d97706',
                        }
                    }
                }
            }
        }
    </script>

    <!-- مكتبة Mammoth.js لاستخراج النصوص من ملفات Word (.docx) -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js"></script>
    
    <!-- مكتبة PDF.js لاستخراج النصوص من ملفات PDF -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
    <script>
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    </script>

    <style>
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: rgba(15, 23, 42, 0.1); }
        ::-webkit-scrollbar-thumb { background: rgba(100, 116, 139, 0.4); border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(100, 116, 139, 0.7); }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }

        .shimmer {
            background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0) 100%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
        }
        @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
        }
    </style>
</head>
<body class="bg-slate-50 text-slate-800 dark:bg-navy-950 dark:text-slate-100 min-h-screen flex flex-col transition-colors duration-300 selection:bg-amber-500 selection:text-white">

    <!-- شريط التنقل العلوي -->
    <header class="sticky top-0 z-30 backdrop-blur-md bg-white/80 dark:bg-navy-900/85 border-b border-slate-200 dark:border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-sky-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
                    <i data-lucide="sparkles" class="w-6 h-6"></i>
                </div>
                <div>
                    <h1 class="text-xl font-extrabold tracking-tight bg-gradient-to-l from-amber-400 to-sky-400 bg-clip-text text-transparent">
                        بَصِيرَة AI
                    </h1>
                    <p class="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">مستكشف المعرفة ومُهندس الأفكار التطويرية</p>
                </div>
            </div>

            <div class="flex items-center gap-2 sm:gap-3">
                <!-- أزرار التصدير والنسخ -->
                <div id="exportActions" class="hidden flex items-center gap-2">
                    <button onclick="copyFullReport()" title="نسخ التقرير الكامل" class="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-navy-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5 text-sm font-medium">
                        <i data-lucide="copy" class="w-4 h-4 text-sky-400"></i>
                        <span class="hidden md:inline">نسخ التقرير</span>
                    </button>
                    <button onclick="downloadMarkdownReport()" title="تصدير كملف Markdown" class="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-navy-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5 text-sm font-medium">
                        <i data-lucide="download" class="w-4 h-4 text-amber-400"></i>
                        <span class="hidden md:inline">تصدير MD</span>
                    </button>
                </div>

                <!-- زر إعدادات مفتاح API -->
                <button onclick="openSettingsModal()" title="إعدادات مفتاح API" class="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-navy-800 dark:hover:bg-slate-700 text-slate-700 dark:text-sky-400 transition flex items-center gap-1.5 text-sm font-medium">
                    <i data-lucide="key-round" class="w-5 h-5"></i>
                    <span id="apiStatusDot" class="w-2 h-2 rounded-full bg-rose-500"></span>
                </button>

                <!-- زر تبديل المظهر -->
                <button id="themeToggle" onclick="toggleTheme()" aria-label="تبديل المظهر" class="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-navy-800 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-400 transition">
                    <i data-lucide="sun" id="sunIcon" class="w-5 h-5 hidden dark:block"></i>
                    <i data-lucide="moon" id="moonIcon" class="w-5 h-5 block dark:hidden"></i>
                </button>
            </div>
        </div>
    </header>

    <!-- إشعار عائم (Toast) -->
    <div id="toastNotification" class="fixed bottom-5 right-5 z-50 hidden items-center gap-2.5 px-4 py-3 rounded-xl bg-navy-900 text-white border border-slate-700 shadow-2xl text-sm font-semibold animate-fade-in">
        <i data-lucide="info" class="w-4 h-4 text-amber-400"></i>
        <span id="toastMessage">تمت العملية بنجاح</span>
    </div>

    <!-- المحتوى الرئيسي -->
    <main class="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">

        <!-- قسم الإدخال ورفع الملفات -->
        <section class="bg-white dark:bg-navy-900 rounded-2xl p-5 sm:p-7 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/80 dark:border-slate-800">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <div>
                    <h2 class="text-lg sm:text-xl font-bold flex items-center gap-2 text-slate-800 dark:text-white">
                        <i data-lucide="file-text" class="w-5 h-5 text-sky-500"></i>
                        مصدر البيانات والمحتوى
                    </h2>
                    <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">ارفع ملفاً (PDF, Word, نصوص، أكواد) أو الصق المحتوى مباشرة لاستخراج الأفكار وتطويرها.</p>
                </div>
                
                <div class="flex flex-wrap items-center gap-2">
                    <button onclick="loadSampleData()" class="px-3.5 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-600 dark:text-sky-400 border border-sky-500/20 text-sm font-semibold transition flex items-center gap-1.5">
                        <i data-lucide="wand-2" class="w-4 h-4"></i>
                        تحميل نص تجريبي
                    </button>
                    <button onclick="clearInput()" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-navy-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium transition flex items-center gap-1.5">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                        مسح
                    </button>
                </div>
            </div>

            <!-- منطقة السحب والإفلات لرفع الملفات -->
            <div id="dropZone" class="relative group border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-sky-500 dark:hover:border-amber-400 rounded-2xl p-6 text-center transition-all cursor-pointer bg-slate-50/50 dark:bg-navy-950/50 mb-5">
                <input type="file" id="fileInput" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept=".pdf,.docx,.txt,.md,.csv,.json,.html,.js,.py,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,*/*" onchange="handleFileSelect(event)">
                
                <div class="flex flex-col items-center justify-center space-y-2 pointer-events-none">
                    <div class="w-12 h-12 rounded-full bg-sky-500/10 dark:bg-amber-500/10 flex items-center justify-center text-sky-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                        <i data-lucide="upload-cloud" class="w-6 h-6"></i>
                    </div>
                    <p class="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200">
                        اضغط لاختيار ملف أو اسحبه وأفلته هنا
                    </p>
                    <p class="text-xs text-slate-500 dark:text-slate-400">
                        يدعم: PDF، DOCX (Word)، TXT، MD، CSV، JSON، والأكواد البرمجية
                    </p>
                </div>

                <!-- مؤشر حالة قراءة الملف -->
                <div id="fileStatusBadge" class="hidden mt-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm font-semibold border border-emerald-500/20">
                    <i data-lucide="check-circle-2" class="w-4 h-4 shrink-0"></i>
                    <span id="fileNameDisplay">تم تحميل الملف</span>
                </div>
            </div>

            <!-- مربع النص -->
            <div class="relative">
                <textarea id="contentInput" rows="6" oninput="updateCharCount()" placeholder="سيظهر النص المستخرج من الملف هنا، أو يمكنك كتابة ولصق أي نص أو فكرة مشروع أو كود برمجي مباشرة..." class="w-full rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-slate-700 focus:border-sky-500 dark:focus:border-amber-400 focus:ring-2 focus:ring-sky-500/20 dark:focus:ring-amber-400/20 p-4 text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 transition resize-y"></textarea>
                <div class="flex justify-between items-center mt-2 text-xs text-slate-500 dark:text-slate-400">
                    <span id="charCount">0 حرف</span>
                    <span>يمكنك تعديل النص بحرية قبل بدء التحليل</span>
                </div>
            </div>

            <!-- زر التحليل الرئيسي -->
            <div class="mt-6 flex justify-end">
                <button id="analyzeBtn" onclick="analyzeContent()" class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-l from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-navy-950 font-bold text-base shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed">
                    <i data-lucide="cpu" class="w-5 h-5"></i>
                    <span>تحليل واستخراج الأفكار والتطوير</span>
                </button>
            </div>
        </section>

        <!-- قسم حالة التحميل -->
        <section id="loadingSection" class="hidden space-y-6">
            <div class="bg-white dark:bg-navy-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 text-center space-y-4">
                <div class="w-14 h-14 mx-auto rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 animate-pulse">
                    <i data-lucide="brain-circuit" class="w-8 h-8 animate-spin"></i>
                </div>
                <h3 class="text-lg font-bold text-slate-800 dark:text-white">جاري قراءة المحتوى بعمق وهندسة الأفكار...</h3>
                <p class="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">يقوم الذكاء الاصطناعي الآن بتفكيك المفاهيم الأساسية، واستنباط فرص التطوير والابتكار القابلة للتنفيذ.</p>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-right">
                    <div class="h-32 rounded-xl bg-slate-100 dark:bg-navy-800 shimmer"></div>
                    <div class="h-32 rounded-xl bg-slate-100 dark:bg-navy-800 shimmer"></div>
                </div>
            </div>
        </section>

        <!-- قسم عرض النتائج -->
        <section id="resultsSection" class="hidden space-y-10 animate-fade-in">
            
            <!-- ملخص عام للملف -->
            <div class="bg-gradient-to-l from-sky-900/20 to-navy-900/40 dark:from-sky-950/50 dark:to-navy-900 border border-sky-500/20 rounded-2xl p-5 sm:p-6">
                <div class="flex items-start gap-3">
                    <div class="p-2.5 rounded-xl bg-sky-500/15 text-sky-400 mt-0.5">
                        <i data-lucide="compass" class="w-6 h-6"></i>
                    </div>
                    <div>
                        <h3 class="text-base font-bold text-sky-600 dark:text-sky-400">الخلاصة التنفيذية للمحتوى</h3>
                        <p id="documentSummary" class="text-sm sm:text-base text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed"></p>
                    </div>
                </div>
            </div>

            <!-- القسم الأول: الأفكار الأساسية المستخرجة -->
            <div class="space-y-4">
                <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                    <div class="flex items-center gap-2.5">
                        <span class="w-8 h-8 rounded-lg bg-sky-500/15 text-sky-500 flex items-center justify-center">
                            <i data-lucide="layers" class="w-5 h-5"></i>
                        </span>
                        <div>
                            <h2 class="text-xl font-extrabold text-slate-800 dark:text-white">الأفكار الأساسية المستخرجة</h2>
                            <p class="text-xs text-slate-500 dark:text-slate-400">المفاهيم والركائز الجوهرية الموجودة داخل المستند</p>
                        </div>
                    </div>
                    <span id="extractedCountBadge" class="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">0 أفكار</span>
                </div>

                <div id="extractedIdeasGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"></div>
            </div>

            <!-- القسم الثاني: الأفكار التطويرية والابتكارية -->
            <div class="space-y-4">
                <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                    <div class="flex items-center gap-2.5">
                        <span class="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-500 flex items-center justify-center">
                            <i data-lucide="rocket" class="w-5 h-5"></i>
                        </span>
                        <div>
                            <h2 class="text-xl font-extrabold text-slate-800 dark:text-white">الأفكار التطويرية والابتكارية</h2>
                            <p class="text-xs text-slate-500 dark:text-slate-400">مقترحات إبداعية لتوسيع المشروع وتعظيم قيمته</p>
                        </div>
                    </div>
                    <span id="innovativeCountBadge" class="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">0 أفكار</span>
                </div>

                <div id="innovativeIdeasGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"></div>
            </div>

        </section>

    </main>

    <!-- النافذة التفاعلية للسرد التفصيلي وخطة التطبيق -->
    <div id="deepDiveModal" class="fixed inset-0 z-50 hidden" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div class="fixed inset-0 bg-slate-950/75 backdrop-blur-sm transition-opacity" onclick="closeDeepDiveModal()"></div>

        <div class="fixed inset-y-0 left-0 max-w-full flex sm:pl-10">
            <div class="w-screen max-w-2xl bg-white dark:bg-navy-900 shadow-2xl border-r border-slate-200 dark:border-slate-800 flex flex-col h-full transform transition-transform">
                
                <!-- رأس النافذة -->
                <div class="px-5 py-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-navy-950/60">
                    <div class="flex items-center gap-2.5">
                        <span id="modalCategoryBadge" class="px-2.5 py-1 rounded-md text-xs font-bold bg-amber-500/15 text-amber-500">
                            تحليل معمق
                        </span>
                        <span class="text-xs text-slate-400 hidden sm:inline">| خارطة طريق تنفيذية</span>
                    </div>
                    <button onclick="closeDeepDiveModal()" class="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800 transition">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>
                </div>

                <!-- جسم النافذة -->
                <div id="modalScrollBody" class="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
                    
                    <div>
                        <h3 id="modalIdeaTitle" class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug"></h3>
                        <p id="modalIdeaSummary" class="text-sm text-slate-500 dark:text-slate-400 mt-2"></p>
                    </div>

                    <!-- مؤشر التحميل -->
                    <div id="modalLoading" class="py-12 text-center space-y-4">
                        <div class="w-12 h-12 mx-auto rounded-full bg-sky-500/10 flex items-center justify-center text-sky-500">
                            <i data-lucide="loader-2" class="w-7 h-7 animate-spin"></i>
                        </div>
                        <p class="text-sm font-semibold text-slate-700 dark:text-slate-300">جاري إعداد السرد التفصيلي وخطوات التطبيق الواقعي...</p>
                        <div class="space-y-3 max-w-md mx-auto pt-2">
                            <div class="h-4 rounded bg-slate-200 dark:bg-navy-800 shimmer"></div>
                            <div class="h-4 rounded bg-slate-200 dark:bg-navy-800 shimmer w-5/6 mx-auto"></div>
                            <div class="h-24 rounded-xl bg-slate-200 dark:bg-navy-800 shimmer mt-4"></div>
                        </div>
                    </div>

                    <!-- محتوى السرد التفصيلي -->
                    <div id="modalDetailsContent" class="hidden space-y-7 animate-fade-in">
                        
                        <!-- 1. السرد الشامل -->
                        <div class="bg-slate-50 dark:bg-navy-950/70 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800">
                            <h4 class="text-base font-bold text-sky-600 dark:text-sky-400 flex items-center gap-2 mb-3">
                                <i data-lucide="book-open" class="w-5 h-5"></i>
                                السرد الشامل والأبعاد الاست
تطبيق مستكشف المعرفة لتحليل الكتب واستخراج الأفكار
