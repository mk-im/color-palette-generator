/**
 * CSS Export Format
 */
import { ExportUtils } from '../ExportUtils.js';

export class CSSExport {
    static export(colors, options = {}) {
        const css = ExportUtils.exportToCSS(colors, options);
        const filename = options.filename || `palette-${Date.now()}.css`;
        ExportUtils.downloadFile(css, filename, 'text/css');
    }
}

