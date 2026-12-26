/* نقطة تجميع البيانات المشتركة بين واجهات الموقع.
 * أضف أو عدّل البيانات في الملفات المنفصلة داخل js/data/ فقط.
 */
const APP_DATA = {};
if (typeof window !== "undefined") window.APP_DATA = APP_DATA;
