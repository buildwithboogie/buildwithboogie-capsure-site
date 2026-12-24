// Small helpers used across the site. You shouldn't need to edit this.

// True when a value has been filled in (not empty, not a [PLACEHOLDER]).
export const isSet = (v) => typeof v === 'string' && v.trim() !== '' && !/\[[^\]]+\]/.test(v);

// True when every piece of text in an entry (e.g. a case study) is filled in.
export const allSet = (entry) => Object.values(entry).every((v) => typeof v !== 'string' || isSet(v));

export const telHref = (phone) => 'tel:' + String(phone).replace(/[^\d+]/g, '');
