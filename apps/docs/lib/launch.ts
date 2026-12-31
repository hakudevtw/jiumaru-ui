// midnight in Taiwan
export const LAUNCH = Date.parse('2027-01-01T00:00:00+08:00');

/** Before the first paint, so that neither the cover nor the page under it flashes. `open` on
 * <html> takes the cover away: after the launch, or once `?peek=jiumaru` has been used. */
export const OPEN_SCRIPT = `try{if(new URLSearchParams(location.search).get('peek')==='jiumaru')localStorage.setItem('peek','1');document.documentElement.classList.toggle('open',Date.now()>=${LAUNCH}||localStorage.getItem('peek')==='1')}catch(e){}`;
