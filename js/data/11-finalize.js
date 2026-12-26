/* تهيئة البيانات بعد تحميل جميع الملفات */
APP_DATA.projects = APP_DATA.projects || [];
APP_DATA.executionProjects = APP_DATA.executionProjects || [];
APP_DATA.projects.push(...APP_DATA.executionProjects.map(project => ({ ...project, progress: project.actualProgress })));
