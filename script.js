function calculateAge() {
    const birthdate = document.getElementById('birthdate').value;

    if (!birthdate) {
        alert('Please enter your birth date!');
        return;
    }

    const birth = new Date(birthdate);
    const now = new Date();

    if (birth > now) {
        alert('Birth date cannot be in the future!');
        return;
    }

    // Calculate exact age
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();

    if (days < 0) {
        months--;
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    // Calculate total values
    const totalDays = Math.floor((now - birth) / (1000 * 60 * 60 * 24));
    const totalHours = totalDays * 24 + now.getHours() - birth.getHours();
    const totalMinutes = totalHours * 60 + now.getMinutes() - birth.getMinutes();
    const totalSeconds = totalMinutes * 60 + now.getSeconds() - birth.getSeconds();
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    // Display main age
    document.getElementById('ageDisplay').innerHTML = `
                <div class="age-item pulse">
                    <span class="age-number">${years}</span>
                    <span class="age-label">Years</span>
                </div>
                <div class="age-item pulse">
                    <span class="age-number">${months}</span>
                    <span class="age-label">Months</span>
                </div>
                <div class="age-item pulse">
                    <span class="age-number">${days}</span>
                    <span class="age-label">Days</span>
                </div>
            `;

    // Calculate additional features
    const nextBirthdayInfo = getNextBirthdayDetails(birth);
    const zodiacSign = getZodiacSign(birth.getMonth() + 1, birth.getDate());
    const chineseZodiac = getChineseZodiac(birth.getFullYear());
    const lifeStage = getLifeStage(years);
    const ageOnPlanets = getAgeOnPlanets(totalDays);
    const lifeEvents = getLifeEvents(years);
    const birthdayWeekday = getBirthdayWeekday(birth);
    const seasonBorn = getSeason(birth.getMonth());

    // Display detailed information
    document.getElementById('detailedInfo').innerHTML = `
                <div class="info-section">
                    <h3 class="section-title">🕐 Time Statistics</h3>
                    <div class="info-row">
                        <span class="info-label">Total Months:</span>
                        <span class="info-value">${totalMonths.toLocaleString()}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Total Weeks:</span>
                        <span class="info-value">${totalWeeks.toLocaleString()}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Total Days:</span>
                        <span class="info-value">${totalDays.toLocaleString()}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Total Hours:</span>
                        <span class="info-value">${totalHours.toLocaleString()}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Total Minutes:</span>
                        <span class="info-value">${totalMinutes.toLocaleString()}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Total Seconds:</span>
                        <span class="info-value">${totalSeconds.toLocaleString()}</span>
                    </div>
                </div>

                <div class="info-section">
                    <h3 class="section-title">🎂 Birthday Information</h3>
                    <div class="info-row">
                        <span class="info-label">Next Birthday:</span>
                        <span class="info-value">${nextBirthdayInfo.days} days (${nextBirthdayInfo.date})</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Born on:</span>
                        <span class="info-value">${birthdayWeekday}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Season Born:</span>
                        <span class="info-value">${seasonBorn}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Birthday Countdown:</span>
                        <span class="info-value countdown" id="countdown">${getCountdownTimer(nextBirthdayInfo.totalHours)}</span>
                    </div>
                </div>

                <div class="info-section">
                    <h3 class="section-title">⭐ Zodiac & Personality</h3>
                    <div class="info-row">
                        <span class="info-label">Zodiac Sign:</span>
                        <span class="info-value">${zodiacSign}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Chinese Zodiac:</span>
                        <span class="info-value">${chineseZodiac}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Life Stage:</span>
                        <span class="info-value">${lifeStage}</span>
                    </div>
                </div>

                <div class="info-section">
                    <h3 class="section-title">🌟 Life Milestones</h3>
                    <div class="milestone-grid">
                        ${lifeEvents.map(event => `
                            <div class="milestone-item ${event.achieved ? 'achieved' : 'upcoming'}">
                                <span class="milestone-icon">${event.icon}</span>
                                <span class="milestone-text">${event.name}</span>
                                <span class="milestone-age">${event.achieved ? '✓' : event.age}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="info-section">
                    <h3 class="section-title">🪐 Age on Other Planets</h3>
                    <div class="planets-grid">
                        ${Object.entries(ageOnPlanets).map(([planet, age]) => `
                            <div class="planet-item">
                                <span class="planet-name">${planet}</span>
                                <span class="planet-age">${age} years</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="info-section">
                    <h3 class="section-title">📊 Fun Facts</h3>
                    <div class="info-row">
                        <span class="info-label">Heartbeats (approx):</span>
                        <span class="info-value">${(totalDays * 100000).toLocaleString()}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Breaths taken (approx):</span>
                        <span class="info-value">${(totalDays * 20000).toLocaleString()}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Times blinked (approx):</span>
                        <span class="info-value">${(totalDays * 17000).toLocaleString()}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Sleep hours (approx):</span>
                        <span class="info-value">${Math.floor(totalHours / 3).toLocaleString()}</span>
                    </div>
                </div>
            `;

    // Show result with animation
    document.getElementById('result').classList.add('show');
}

function getNextBirthdayDetails(birthDate) {
    const now = new Date();
    const nextBirthday = new Date(now.getFullYear(), birthDate.getMonth(), birthDate.getDate());

    if (nextBirthday <= now) {
        nextBirthday.setFullYear(now.getFullYear() + 1);
    }

    const diffTime = nextBirthday - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const totalHours = Math.ceil(diffTime / (1000 * 60 * 60));

    return {
        days: diffDays,
        totalHours: totalHours,
        date: nextBirthday.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    };
}

function getZodiacSign(month, day) {
    const signs = [
        { sign: "♑ Capricorn", start: [12, 22], end: [1, 19] },
        { sign: "♒ Aquarius", start: [1, 20], end: [2, 18] },
        { sign: "♓ Pisces", start: [2, 19], end: [3, 20] },
        { sign: "♈ Aries", start: [3, 21], end: [4, 19] },
        { sign: "♉ Taurus", start: [4, 20], end: [5, 20] },
        { sign: "♊ Gemini", start: [5, 21], end: [6, 20] },
        { sign: "♋ Cancer", start: [6, 21], end: [7, 22] },
        { sign: "♌ Leo", start: [7, 23], end: [8, 22] },
        { sign: "♍ Virgo", start: [8, 23], end: [9, 22] },
        { sign: "♎ Libra", start: [9, 23], end: [10, 22] },
        { sign: "♏ Scorpio", start: [10, 23], end: [11, 21] },
        { sign: "♐ Sagittarius", start: [11, 22], end: [12, 21] }
    ];

    for (let sign of signs) {
        if (sign.start[0] === sign.end[0]) {
            if (month === sign.start[0] && day >= sign.start[1] && day <= sign.end[1]) {
                return sign.sign;
            }
        } else {
            if ((month === sign.start[0] && day >= sign.start[1]) ||
                (month === sign.end[0] && day <= sign.end[1])) {
                return sign.sign;
            }
        }
    }
    return "♑ Capricorn";
}

function getChineseZodiac(year) {
    const animals = [
        "🐭 Rat", "🐮 Ox", "🐅 Tiger", "🐰 Rabbit", "🐲 Dragon", "🐍 Snake",
        "🐎 Horse", "🐐 Goat", "🐵 Monkey", "🐓 Rooster", "🐕 Dog", "🐷 Pig"
    ];
    return animals[(year - 1900) % 12];
}

function getLifeStage(years) {
    if (years < 2) return "👶 Infant";
    if (years < 6) return "🧒 Toddler";
    if (years < 13) return "👧 Child";
    if (years < 20) return "👦 Teenager";
    if (years < 30) return "👨 Young Adult";
    if (years < 50) return "👩 Adult";
    if (years < 65) return "👨‍💼 Middle-aged";
    return "👴 Senior";
}

function getAgeOnPlanets(totalDays) {
    const planetYears = {
        Mercury: 88,
        Venus: 225,
        Mars: 687,
        Jupiter: 4333,
        Saturn: 10759,
        Uranus: 30687,
        Neptune: 60190
    };

    const result = {};
    for (let planet in planetYears) {
        result[planet] = (totalDays / planetYears[planet]).toFixed(1);
    }
    return result;
}

function getLifeEvents(years) {
    const events = [
        { name: "First Steps", age: 1, icon: "👶", achieved: years >= 1 },
        { name: "School Start", age: 5, icon: "🎒", achieved: years >= 5 },
        { name: "Teenager", age: 13, icon: "🧑‍🎓", achieved: years >= 13 },
        { name: "Driving", age: 16, icon: "🚗", achieved: years >= 16 },
        { name: "Voting Age", age: 18, icon: "🗳️", achieved: years >= 18 },
        { name: "Drinking Age", age: 21, icon: "🍷", achieved: years >= 21 },
        { name: "Quarter Century", age: 25, icon: "🎉", achieved: years >= 25 },
        { name: "Thirty", age: 30, icon: "🎂", achieved: years >= 30 },
        { name: "Mid-life", age: 40, icon: "💼", achieved: years >= 40 },
        { name: "Half Century", age: 50, icon: "👑", achieved: years >= 50 },
        { name: "Retirement", age: 65, icon: "🏖️", achieved: years >= 65 }
    ];
    return events;
}

function getBirthdayWeekday(birthDate) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[birthDate.getDay()];
}

function getSeason(month) {
    const seasons = {
        0: "❄️ Winter", 1: "❄️ Winter", 2: "🌸 Spring",
        3: "🌸 Spring", 4: "🌸 Spring", 5: "☀️ Summer",
        6: "☀️ Summer", 7: "☀️ Summer", 8: "🍂 Fall",
        9: "🍂 Fall", 10: "🍂 Fall", 11: "❄️ Winter"
    };
    return seasons[month];
}

function getCountdownTimer(hours) {
    const days = Math.floor(hours / 24);
    const hrs = hours % 24;
    return `${days}d ${hrs}h`;
}

function resetCalculator() {
    document.getElementById('birthdate').value = '';
    document.getElementById('result').classList.remove('show');
    document.getElementById('ageDisplay').innerHTML = '';
    document.getElementById('detailedInfo').innerHTML = '';
}

// Set max date to today
document.getElementById('birthdate').max = new Date().toISOString().split('T')[0];