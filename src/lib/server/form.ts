/**
 * Read a form field as a string. FormDataEntryValue can be File; ignore non-strings.
 */
export function readStringField(form: FormData, key: string): string {
	const value = form.get(key);
	return typeof value === 'string' ? value : '';
}
