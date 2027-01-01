import { ORDER_TEMPLATE } from '#common/templates/order.js';
import { getEmailLink } from '#core/common/lib/get-email-link.js';

const MAILTO_CONSENT_TEMPLATE = /* html */ `
	<div class="_small">
		Отправляя письмо, вы соглашаетесь с <a class="text-link" href="/privacy">Политикой обработки персональных данных</a>.
	</div>
`;

/** @type {(statusCode: number, message?: string) => string} */
function renderErrorPage(statusCode, message = '') {
	const emailLink = getEmailLink({ subject: 'Ошибка на сайте' });
	const messageTemplate = message ? /* html */ `<p class="_separated-lg">${message}</p>` : '';

	return /* html */ `
		<section class="content content--centered">
			<h2 class="_visually-hidden">Ошибка ${statusCode}</h2>
			${messageTemplate}
			<p class="_separated">Свяжитесь с <a class="text-link" href="${emailLink}">разработчиком</a>.</p>
			${MAILTO_CONSENT_TEMPLATE}
		</section>
		${ORDER_TEMPLATE}
	`;
}

export { renderErrorPage };
