export function initContactForm(): void {
    const form = document.querySelector<HTMLFormElement>('#contactform');
    const button = document.querySelector<HTMLButtonElement>('#contactSubmit');
    const status = document.querySelector<HTMLElement>('#contactStatus');
    if (!form || !button || !status) return;

    const showStatus = (state: 'sending' | 'success' | 'error', text: string): void => {
        status.dataset.state = state;
        status.textContent = text;
    };

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (button.disabled) return;

        const data = new FormData(form);
        button.disabled = true;
        showStatus('sending', 'Sending your message...');

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                headers: { Accepts: 'application/json' },
                body: data,
                signal: AbortSignal.timeout(20000),
            });
            const result = (await response.json()) as { success?: boolean };
            if (!response.ok || result.success !== true) {
                throw new Error('Form service returned ${response.status}');
            }

            form.reset();
            showStatus('success', 'Message sent. Thank you, I will reply by email.');
        } catch (error) {
            console.error('Contact form failed', error);
            showStatus('error', 'Failed to send message. Please try again. ');
            appendMailtoFallback(status, data);
        } finally {
            button.disabled = false;
        }
    });
}

// Reuse the address of the existing EMAIL link and carries the typed message over.
function appendMailtoFallback(status: HTMLElement, data: FormData): void {
    const emailLink = document.querySelector<HTMLAnchorElement>('a[href^="mailto:"]');
    if (!emailLink) return;

    const subject = encodeURIComponent(`Portfolio message from ${String(data.get('name') ?? '')}`);
    const body = encodeURIComponent(String(data.get('message') ?? ''));
    const link = document.createElement('a');
    link.href = `${emailLink.href}?subject=${subject}&body=${body}`;
    link.textContent = 'Email me instead';
    status.append(link);
}