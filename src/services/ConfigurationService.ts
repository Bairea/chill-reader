import * as vscode from 'vscode';
import { DisplayMode } from '../models/types';

export class ConfigurationService {
    public getCharsPerLine(): number {
        return vscode.workspace.getConfiguration('chill-reader').get('charsPerLine', 50);
    }

    public getLinesPerPage(): number {
        return vscode.workspace.getConfiguration('chill-reader').get('linesPerPage', 1);
    }

    public getDisplayMode(): DisplayMode {
        return vscode.workspace.getConfiguration('chill-reader').get<DisplayMode>('displayMode', 'overlay');
    }

    public getOpacity(): number {
        return vscode.workspace.getConfiguration('chill-reader').get('opacity', 0.5);
    }

    public getCustomColor(): string {
        return vscode.workspace.getConfiguration('chill-reader').get('customColor', '');
    }

    public getCleanText(): boolean {
        return vscode.workspace.getConfiguration('chill-reader').get('cleanText', false);
    }
}
