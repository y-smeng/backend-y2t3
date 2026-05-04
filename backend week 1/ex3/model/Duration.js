
export class Duration {
 /**
* Total duration in seconds.
* @type {number}
* @private
*/
_totalSeconds;
 /**
* Creates a new Duration object.
* @param {number} [seconds=0] - The number of seconds.
*/
 constructor(seconds = 0) {
 // YOUR CODE
    this._totalSeconds = Number(seconds) || 0;
 }
/**
* Creates a new Duration from a number of minutes and seconds.
* @param {number} [minutes=0] - The number of minutes.
* @param {number} [seconds=0] - The number of seconds.
* @returns {Duration} A new Duration instance.
*/
 static fromMinutesAndSeconds(minutes = 0, seconds = 0) {
 // YOUR CODE
        const totalSeconds = 
            (Number(minutes) || 0) * 60 + (Number(seconds) || 0);
    return new Duration(totalSeconds)
 }

 /**
* Converts the duration into a human-readable string, e.g., "2m 30s".
* @returns {string} the formatted duration string.
*/
toString = () => {
 // YOUR CODE
 const minutes = Math.floor(this._totalSeconds / 60);
    const seconds = this._totalSeconds % 60;
    return `${minutes}m ${seconds}s`;
};
    /**
* Returns a new Duration by adding another duration.
* @param {Duration} other - Another duration to add.
* @returns {Duration} A new Duration representing the sum.
*/
plus = (other) => {
 // YOUR CODE
 return new Duration(this._totalSeconds + other._totalSeconds);
}
/**
 * Returns a new Duration by subtracting another duration.
 * @param {Duration} other - Another duration to subtract.
 * @returns {Duration} A new Duration representing the difference.
 */
minus = (other) => {
 // YOUR CODE
 const resultSeconds = this._totalSeconds - other._totalSeconds;
 return new Duration(resultSeconds);
}

}

