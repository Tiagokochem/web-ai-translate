import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { FormController } from './formController.js';

function createViewStub() {
    return {
        onTemperatureChange() {},
        onTopKChange() {},
        onFileChange() {},
        onFileButtonClick() {},
        onFormSubmit(cb) {
            this._submit = cb;
        },
        async triggerSubmit() {
            await this._submit({ preventDefault() {} });
        },
        getQuestionText: () => 'hello',
        getTemperature: () => 0.7,
        getTopK: () => 40,
        getFile: () => undefined,
        setOutput() {},
        updateTemperatureDisplay() {},
        updateTopKDisplay() {},
        setButtonToStopMode() {},
        setButtonToSendMode() {},
    };
}

describe('FormController', () => {
    it('não chama createSession quando a pergunta está vazia', async () => {
        const view = createViewStub();
        view.getQuestionText = () => '   ';
        let createCalls = 0;
        const aiService = {
            createSession() {
                createCalls++;
                return (async function* () {})();
            },
            isAborted: () => false,
            abort() {},
        };
        const translationService = { translateToPortuguese: async () => '' };
        const controller = new FormController(aiService, translationService, view);
        controller.setupEventListeners();
        await view.triggerSubmit();
        assert.equal(createCalls, 0);
    });

    it('após fluxo completo, traduz uma vez e define saída traduzida', async () => {
        const view = createViewStub();
        const outputs = [];
        view.setOutput = (t) => outputs.push(t);

        const aiService = {
            async createSession() {
                async function* gen() {
                    yield 'a';
                    yield 'b';
                }
                return gen();
            },
            isAborted: () => false,
            abort() {},
        };
        let translateCalls = 0;
        const translationService = {
            async translateToPortuguese(text) {
                translateCalls++;
                return `[pt]${text}`;
            },
        };

        const controller = new FormController(aiService, translationService, view);
        controller.setupEventListeners();
        await view.triggerSubmit();

        assert.equal(translateCalls, 1);
        assert.equal(outputs[outputs.length - 1], '[pt]ab');
    });
});
