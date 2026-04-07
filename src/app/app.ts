import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import OpenAI from 'openai';
import { lastValueFrom } from 'rxjs';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, FormsModule],
    templateUrl: './app.html',
    styleUrl: './app.scss'
})
export class App {

    protected prompt = signal('4');
    private http = inject(HttpClient);

    protected async load() {
        console.time();
        
        const client = new OpenAI({
            baseURL: 'http://localhost:1234/v1',
            apiKey: '',
            dangerouslyAllowBrowser: true,

        });
  const completion = await client.chat.completions.create({
    model: 'any-model',
    response_format: {
        type: "json_schema",
        json_schema: {
            name: "math_solver",
            strict: true,
            schema: {
                type: "object",
                properties: {
                    answer: { "type": "number" }    // The actual result
                },
                required: ["answer"],
                additionalProperties: false
            }
        }
    },
    messages: [
        { 
            role: 'system', 
            content: 'First explain the math step-by-step in the reasoning field, then provide the final number in the answer field. You should be able to return a precise answer.' 
        },
        { role: 'user', content: `Take ${this.prompt()} and multiply it by 3.1416.` },
    ],
    temperature: 0 // Keep it at 0 for math!
})
        console.log(this.prompt(),completion.choices[0].message.content);
        console.timeEnd();

    }
}
