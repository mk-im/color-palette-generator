/**
 * JSON Export Format
 */
import { ExportUtils } from '../ExportUtils.js';

export class JSONExport {
    static export(colors, options = {}) {
        const json = ExportUtils.exportToJSON(colors, options);
        const filename = options.filename || `palette-${Date.now()}.json`;
        ExportUtils.downloadFile(json, filename, 'application/json');
    }
}

