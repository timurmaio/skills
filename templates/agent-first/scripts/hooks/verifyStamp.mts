/**
 * Последний шаг `pnpm verify`: записывает, на каком дереве файлов проверки прошли.
 * Stop-хук сверяет с ним текущее дерево: любая правка после verify делает отметку несвежей.
 * В CI и вне git-репозитория отметка не нужна и не роняет `pnpm verify`.
 */

import { getWorkingTree, writeVerifyStamp } from "./agentState.mts";

if (process.env.CI) {
	process.exit(0);
}

try {
	const cwd = process.cwd();

	writeVerifyStamp(cwd, { tree: getWorkingTree(cwd), verifiedAt: new Date().toISOString() });
	console.log("pnpm verify прошёл: отметка для Stop-хука записана.");
} catch {
	// Вне git-репозитория или без доступного .git отметка не пишется и не ломает verify.
}
