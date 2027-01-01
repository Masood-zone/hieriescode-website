/**
 * Runs before the first paint and marks the page with the visitor's system, so CSS can show the right download
 * without a jump. Nothing is sent or stored. It sets no mark when there is no app for the system or it can't be
 * sure: phones, tablets (iPads can say they are Macs, but have a touch screen), ChromeOS, TVs, consoles and Linux on ARM.
 */
export const osScript = `(function(){var n=navigator,u=n.userAgent,o;if(/Android|CrOS|iPhone|iPad|iPod|Mobile|Windows Phone|Xbox/i.test(u))return;if(/Windows NT/.test(u))o="windows";else if(/Macintosh/.test(u)){if(!(n.maxTouchPoints>1))o="mac"}else if(/X11;.*Linux/.test(u)&&!/arm|aarch/i.test(u+n.platform))o="linux";if(o)document.documentElement.dataset.os=o})()`;
