// Stanford Shuttle Commute Planner JavaScript

// Data
const outboundOptions = [
    {"option": 1, "home_departure": "6:48 AM", "slac_departure": "7:00 AM", "chem_h_arrival": "7:16 AM", "line_c_departure": "7:31 AM", "schwab_arrival": "7:35 AM", "kmc_arrival": "7:39 AM", "wait_time": 15, "quality": "Long wait"},
    {"option": 2, "home_departure": "7:28 AM", "slac_departure": "7:40 AM", "chem_h_arrival": "7:56 AM", "line_c_departure": "8:05 AM", "schwab_arrival": "8:09 AM", "kmc_arrival": "8:13 AM", "wait_time": 9, "quality": "Longer wait"},
    {"option": 3, "home_departure": "8:08 AM", "slac_departure": "8:20 AM", "chem_h_arrival": "8:36 AM", "line_c_departure": "8:39 AM", "schwab_arrival": "8:43 AM", "kmc_arrival": "8:47 AM", "wait_time": 3, "quality": "Good"},
    {"option": 4, "home_departure": "8:48 AM", "slac_departure": "9:00 AM", "chem_h_arrival": "9:16 AM", "line_c_departure": "9:30 AM", "schwab_arrival": "9:34 AM", "kmc_arrival": "9:38 AM", "wait_time": 14, "quality": "Long wait"},
    {"option": 5, "home_departure": "9:28 AM", "slac_departure": "9:40 AM", "chem_h_arrival": "9:56 AM", "line_c_departure": "10:04 AM", "schwab_arrival": "10:08 AM", "kmc_arrival": "10:12 AM", "wait_time": 8, "quality": "Longer wait"},
    {"option": 6, "home_departure": "10:08 AM", "slac_departure": "10:20 AM", "chem_h_arrival": "10:36 AM", "line_c_departure": "10:38 AM", "schwab_arrival": "10:42 AM", "kmc_arrival": "10:46 AM", "wait_time": 2, "quality": "Good"},
    {"option": 7, "home_departure": "12:48 PM", "slac_departure": "1:00 PM", "chem_h_arrival": "1:16 PM", "line_c_departure": "1:28 PM", "schwab_arrival": "1:32 PM", "kmc_arrival": "1:36 PM", "wait_time": 12, "quality": "Long wait"},
    {"option": 8, "home_departure": "1:28 PM", "slac_departure": "1:40 PM", "chem_h_arrival": "1:56 PM", "line_c_departure": "2:02 PM", "schwab_arrival": "2:06 PM", "kmc_arrival": "2:10 PM", "wait_time": 6, "quality": "Longer wait"},
    {"option": 9, "home_departure": "3:28 PM", "slac_departure": "3:40 PM", "chem_h_arrival": "3:56 PM", "line_c_departure": "4:01 PM", "schwab_arrival": "4:05 PM", "kmc_arrival": "4:09 PM", "wait_time": 5, "quality": "Good"},
    {"option": 10, "home_departure": "4:48 PM", "slac_departure": "5:00 PM", "chem_h_arrival": "5:16 PM", "line_c_departure": "5:26 PM", "schwab_arrival": "5:30 PM", "kmc_arrival": "5:34 PM", "wait_time": 10, "quality": "Longer wait"},
    {"option": 11, "home_departure": "5:28 PM", "slac_departure": "5:40 PM", "chem_h_arrival": "5:56 PM", "line_c_departure": "6:00 PM", "schwab_arrival": "6:04 PM", "kmc_arrival": "6:08 PM", "wait_time": 4, "quality": "Good"}
];

const returnOptions = [
    {"option": 1, "kmc_departure": "7:15 AM", "schwab_departure": "7:19 AM", "chem_h_arrival": "7:39 AM", "slac_departure": "7:40 AM", "sand_hill_arrival": "7:56 AM", "home_arrival": "8:08 AM", "wait_time": 1, "quality": "Good"},
    {"option": 2, "kmc_departure": "7:49 AM", "schwab_departure": "7:53 AM", "chem_h_arrival": "8:13 AM", "slac_departure": "8:20 AM", "sand_hill_arrival": "8:36 AM", "home_arrival": "8:48 AM", "wait_time": 7, "quality": "Longer wait"},
    {"option": 3, "kmc_departure": "8:23 AM", "schwab_departure": "8:27 AM", "chem_h_arrival": "8:47 AM", "slac_departure": "9:00 AM", "sand_hill_arrival": "9:16 AM", "home_arrival": "9:28 AM", "wait_time": 13, "quality": "Long wait"},
    {"option": 4, "kmc_departure": "8:57 AM", "schwab_departure": "9:01 AM", "chem_h_arrival": "9:21 AM", "slac_departure": "9:40 AM", "sand_hill_arrival": "9:56 AM", "home_arrival": "10:08 AM", "wait_time": 19, "quality": "Long wait"},
    {"option": 5, "kmc_departure": "9:14 AM", "schwab_departure": "9:18 AM", "chem_h_arrival": "9:38 AM", "slac_departure": "9:40 AM", "sand_hill_arrival": "9:56 AM", "home_arrival": "10:08 AM", "wait_time": 2, "quality": "Good"},
    {"option": 6, "kmc_departure": "9:48 AM", "schwab_departure": "9:52 AM", "chem_h_arrival": "10:12 AM", "slac_departure": "10:20 AM", "sand_hill_arrival": "10:36 AM", "home_arrival": "10:48 AM", "wait_time": 8, "quality": "Longer wait"},
    {"option": 7, "kmc_departure": "11:13 AM", "schwab_departure": "11:17 AM", "chem_h_arrival": "11:37 AM", "slac_departure": "11:40 AM", "sand_hill_arrival": "11:56 AM", "home_arrival": "12:08 PM", "wait_time": 3, "quality": "Good"},
    {"option": 8, "kmc_departure": "11:47 AM", "schwab_departure": "11:51 AM", "chem_h_arrival": "12:11 PM", "slac_departure": "12:20 PM", "sand_hill_arrival": "12:36 PM", "home_arrival": "12:48 PM", "wait_time": 9, "quality": "Longer wait"},
    {"option": 9, "kmc_departure": "12:21 PM", "schwab_departure": "12:25 PM", "chem_h_arrival": "12:45 PM", "slac_departure": "1:00 PM", "sand_hill_arrival": "1:16 PM", "home_arrival": "1:28 PM", "wait_time": 15, "quality": "Long wait"},
    {"option": 10, "kmc_departure": "3:11 PM", "schwab_departure": "3:15 PM", "chem_h_arrival": "3:35 PM", "slac_departure": "3:40 PM", "sand_hill_arrival": "3:56 PM", "home_arrival": "4:08 PM", "wait_time": 5, "quality": "Good"},
    {"option": 11, "kmc_departure": "3:45 PM", "schwab_departure": "3:49 PM", "chem_h_arrival": "4:09 PM", "slac_departure": "4:20 PM", "sand_hill_arrival": "4:36 PM", "home_arrival": "4:48 PM", "wait_time": 11, "quality": "Long wait"},
    {"option": 12, "kmc_departure": "4:19 PM", "schwab_departure": "4:23 PM", "chem_h_arrival": "4:43 PM", "slac_departure": "5:00 PM", "sand_hill_arrival": "5:16 PM", "home_arrival": "5:28 PM", "wait_time": 17, "quality": "Long wait"},
    {"option": 13, "kmc_departure": "5:10 PM", "schwab_departure": "5:14 PM", "chem_h_arrival": "5:34 PM", "slac_departure": "5:40 PM", "sand_hill_arrival": "5:56 PM", "home_arrival": "6:08 PM", "wait_time": 6, "quality": "Longer wait"},
    {"option": 14, "kmc_departure": "5:44 PM", "schwab_departure": "5:48 PM", "chem_h_arrival": "6:08 PM", "slac_departure": "6:20 PM", "sand_hill_arrival": "6:36 PM", "home_arrival": "6:48 PM", "wait_time": 12, "quality": "Long wait"},
    {"option": 15, "kmc_departure": "6:18 PM", "schwab_departure": "6:22 PM", "chem_h_arrival": "6:42 PM", "slac_departure": "7:00 PM", "sand_hill_arrival": "7:16 PM", "home_arrival": "7:28 PM", "wait_time": 18, "quality": "Long wait"},
    {"option": 16, "kmc_departure": "6:35 PM", "schwab_departure": "6:39 PM", "chem_h_arrival": "6:59 PM", "slac_departure": "7:00 PM", "sand_hill_arrival": "7:16 PM", "home_arrival": "7:28 PM", "wait_time": 1, "quality": "Good"},
    {"option": 17, "kmc_departure": "7:09 PM", "schwab_departure": "7:13 PM", "chem_h_arrival": "7:33 PM", "slac_departure": "7:40 PM", "sand_hill_arrival": "7:56 PM", "home_arrival": "8:08 PM", "wait_time": 7, "quality": "Longer wait"},
    {"option": 18, "kmc_departure": "7:43 PM", "schwab_departure": "7:47 PM", "chem_h_arrival": "8:07 PM", "slac_departure": "8:20 PM", "sand_hill_arrival": "8:36 PM", "home_arrival": "8:48 PM", "wait_time": 13, "quality": "Long wait"}
];

// Global state
let currentJourney = 'outbound';
let qualityFilter = 'all';
let timeFilter = 'all';

// DOM elements - will be initialized after DOM loads
let outboundTab, returnTab, outboundContent, returnContent;
let outboundOptionsContainer, returnOptionsContainer;
let qualityFilterSelect, timeFilterSelect;
let modal, modalTitle, journeySteps, closeModal;

// Utility functions
function parseTime(timeStr) {
    const [time, period] = timeStr.split(' ');
    const [hours, minutes] = time.split(':');
    let hour = parseInt(hours);
    
    if (period === 'PM' && hour !== 12) {
        hour += 12;
    } else if (period === 'AM' && hour === 12) {
        hour = 0;
    }
    
    return hour * 60 + parseInt(minutes);
}

function getTimeOfDay(timeStr) {
    const minutes = parseTime(timeStr);
    const hours = Math.floor(minutes / 60);
    
    if (hours >= 6 && hours < 12) return 'morning';
    if (hours >= 12 && hours < 18) return 'afternoon';
    return 'evening';
}

function getQualityClass(quality) {
    switch (quality) {
        case 'Good': return 'good';
        case 'Longer wait': return 'longer';
        case 'Long wait': return 'long';
        default: return 'good';
    }
}

function filterOptions(options, isOutbound = true) {
    return options.filter(option => {
        // Quality filter
        if (qualityFilter !== 'all' && option.quality !== qualityFilter) {
            return false;
        }
        
        // Time filter
        if (timeFilter !== 'all') {
            const departureTime = isOutbound ? option.home_departure : option.kmc_departure;
            const timeOfDay = getTimeOfDay(departureTime);
            if (timeOfDay !== timeFilter) {
                return false;
            }
        }
        
        return true;
    });
}

function createOutboundOptionCard(option) {
    const qualityClass = getQualityClass(option.quality);
    
    return `
        <div class="option-card quality-${qualityClass}" onclick="showJourneyDetails('outbound', ${option.option})">
            <div class="option-header">
                <h3 class="option-title">Option ${option.option}</h3>
                <span class="quality-badge ${qualityClass}">${option.quality}</span>
            </div>
            <div class="option-times">
                <div class="time-step">
                    <div class="time">${option.home_departure}</div>
                    <div class="location">Home</div>
                </div>
                <div class="time-step">
                    <div class="time">${option.slac_departure}</div>
                    <div class="location">SLAC Stop</div>
                </div>
                <div class="time-step">
                    <div class="time">${option.chem_h_arrival}</div>
                    <div class="location">ChEM-H</div>
                </div>
                <div class="time-step">
                    <div class="time">${option.line_c_departure}</div>
                    <div class="location">Line C</div>
                </div>
                <div class="time-step">
                    <div class="time">${option.schwab_arrival}</div>
                    <div class="location">Schwab</div>
                </div>
                <div class="time-step">
                    <div class="time">${option.kmc_arrival}</div>
                    <div class="location">KMC</div>
                </div>
            </div>
            <div class="wait-time">Transfer wait: ${option.wait_time} minutes</div>
        </div>
    `;
}

function createReturnOptionCard(option) {
    const qualityClass = getQualityClass(option.quality);
    
    return `
        <div class="option-card quality-${qualityClass}" onclick="showJourneyDetails('return', ${option.option})">
            <div class="option-header">
                <h3 class="option-title">Option ${option.option}</h3>
                <span class="quality-badge ${qualityClass}">${option.quality}</span>
            </div>
            <div class="option-times">
                <div class="time-step">
                    <div class="time">${option.kmc_departure}</div>
                    <div class="location">KMC</div>
                </div>
                <div class="time-step">
                    <div class="time">${option.schwab_departure}</div>
                    <div class="location">Schwab</div>
                </div>
                <div class="time-step">
                    <div class="time">${option.chem_h_arrival}</div>
                    <div class="location">ChEM-H</div>
                </div>
                <div class="time-step">
                    <div class="time">${option.slac_departure}</div>
                    <div class="location">SLAC</div>
                </div>
                <div class="time-step">
                    <div class="time">${option.sand_hill_arrival}</div>
                    <div class="location">Sand Hill</div>
                </div>
                <div class="time-step">
                    <div class="time">${option.home_arrival}</div>
                    <div class="location">Home</div>
                </div>
            </div>
            <div class="wait-time">Transfer wait: ${option.wait_time} minutes</div>
        </div>
    `;
}

function renderOptions() {
    const outboundFiltered = filterOptions(outboundOptions, true);
    const returnFiltered = filterOptions(returnOptions, false);
    
    // Render outbound options
    if (outboundFiltered.length === 0) {
        outboundOptionsContainer.innerHTML = `
            <div class="empty-state">
                <h4>No options found</h4>
                <p>Try adjusting your filters to see more journey options.</p>
            </div>
        `;
    } else {
        outboundOptionsContainer.innerHTML = outboundFiltered
            .map(option => createOutboundOptionCard(option))
            .join('');
    }
    
    // Render return options
    if (returnFiltered.length === 0) {
        returnOptionsContainer.innerHTML = `
            <div class="empty-state">
                <h4>No options found</h4>
                <p>Try adjusting your filters to see more journey options.</p>
            </div>
        `;
    } else {
        returnOptionsContainer.innerHTML = returnFiltered
            .map(option => createReturnOptionCard(option))
            .join('');
    }
}

function showJourneyDetails(journeyType, optionNumber) {
    const option = journeyType === 'outbound' 
        ? outboundOptions.find(o => o.option === optionNumber)
        : returnOptions.find(o => o.option === optionNumber);
    
    if (!option) return;
    
    modalTitle.textContent = `${journeyType === 'outbound' ? 'Outbound' : 'Return'} Journey - Option ${optionNumber}`;
    
    let stepsHtml = '';
    
    if (journeyType === 'outbound') {
        stepsHtml = `
            <div class="journey-step">
                <div class="step-icon walk">🚶</div>
                <div class="step-details">
                    <div class="step-time">${option.home_departure}</div>
                    <p class="step-description">Walk from home (3890 Alameda de las Pulgas) to SLAC stop (12 minutes)</p>
                </div>
            </div>
            <div class="journey-step">
                <div class="step-icon shuttle">🚌</div>
                <div class="step-details">
                    <div class="step-time">${option.slac_departure} - ${option.chem_h_arrival}</div>
                    <p class="step-description">Take SLAC shuttle from Sand Hill Road to ChEM-H Building (16 minutes)</p>
                </div>
            </div>
            <div class="journey-step">
                <div class="step-icon transfer">⏱️</div>
                <div class="step-details">
                    <div class="step-time">${option.chem_h_arrival} - ${option.line_c_departure}</div>
                    <p class="step-description">Transfer at ChEM-H - Wait ${option.wait_time} minutes for Line C (${option.quality})</p>
                </div>
            </div>
            <div class="journey-step">
                <div class="step-icon shuttle">🚐</div>
                <div class="step-details">
                    <div class="step-time">${option.line_c_departure} - ${option.schwab_arrival}</div>
                    <p class="step-description">Take Line C from ChEM-H to Schwab Residential Center (4 minutes)</p>
                </div>
            </div>
            <div class="journey-step">
                <div class="step-icon walk">🚶</div>
                <div class="step-details">
                    <div class="step-time">${option.schwab_arrival} - ${option.kmc_arrival}</div>
                    <p class="step-description">Walk from Schwab to Knight Management Center (4 minutes)</p>
                </div>
            </div>
        `;
    } else {
        stepsHtml = `
            <div class="journey-step">
                <div class="step-icon walk">🚶</div>
                <div class="step-details">
                    <div class="step-time">${option.kmc_departure}</div>
                    <p class="step-description">Walk from Knight Management Center to Schwab stop (4 minutes)</p>
                </div>
            </div>
            <div class="journey-step">
                <div class="step-icon shuttle">🚐</div>
                <div class="step-details">
                    <div class="step-time">${option.schwab_departure} - ${option.chem_h_arrival}</div>
                    <p class="step-description">Take Line C from Schwab to ChEM-H Building (20 minutes)</p>
                </div>
            </div>
            <div class="journey-step">
                <div class="step-icon transfer">⏱️</div>
                <div class="step-details">
                    <div class="step-time">${option.chem_h_arrival} - ${option.slac_departure}</div>
                    <p class="step-description">Transfer at ChEM-H - Wait ${option.wait_time} minutes for SLAC shuttle (${option.quality})</p>
                </div>
            </div>
            <div class="journey-step">
                <div class="step-icon shuttle">🚌</div>
                <div class="step-details">
                    <div class="step-time">${option.slac_departure} - ${option.sand_hill_arrival}</div>
                    <p class="step-description">Take SLAC shuttle from ChEM-H to Sand Hill Road (16 minutes)</p>
                </div>
            </div>
            <div class="journey-step">
                <div class="step-icon walk">🚶</div>
                <div class="step-details">
                    <div class="step-time">${option.sand_hill_arrival} - ${option.home_arrival}</div>
                    <p class="step-description">Walk from SLAC stop to home (3890 Alameda de las Pulgas) (12 minutes)</p>
                </div>
            </div>
        `;
    }
    
    journeySteps.innerHTML = stepsHtml;
    modal.classList.remove('hidden');
}

function switchToOutbound() {
    currentJourney = 'outbound';
    
    // Update tab states
    outboundTab.classList.add('active');
    returnTab.classList.remove('active');
    
    // Update content visibility
    outboundContent.classList.add('active');
    returnContent.classList.remove('active');
    
    // Update button styles
    outboundTab.classList.remove('btn--secondary');
    outboundTab.classList.add('btn--primary');
    returnTab.classList.remove('btn--primary');
    returnTab.classList.add('btn--secondary');
}

function switchToReturn() {
    currentJourney = 'return';
    
    // Update tab states
    returnTab.classList.add('active');
    outboundTab.classList.remove('active');
    
    // Update content visibility
    returnContent.classList.add('active');
    outboundContent.classList.remove('active');
    
    // Update button styles
    returnTab.classList.remove('btn--secondary');
    returnTab.classList.add('btn--primary');
    outboundTab.classList.remove('btn--primary');
    outboundTab.classList.add('btn--secondary');
}

function initializeEventListeners() {
    // Tab switching
    outboundTab.addEventListener('click', switchToOutbound);
    returnTab.addEventListener('click', switchToReturn);

    // Filter event listeners
    qualityFilterSelect.addEventListener('change', (e) => {
        qualityFilter = e.target.value;
        renderOptions();
    });

    timeFilterSelect.addEventListener('change', (e) => {
        timeFilter = e.target.value;
        renderOptions();
    });

    // Modal event listeners
    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            modal.classList.add('hidden');
        }
    });
}

// Make showJourneyDetails available globally
window.showJourneyDetails = showJourneyDetails;

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    // Initialize DOM elements
    outboundTab = document.getElementById('outbound-tab');
    returnTab = document.getElementById('return-tab');
    outboundContent = document.getElementById('outbound-content');
    returnContent = document.getElementById('return-content');
    outboundOptionsContainer = document.getElementById('outbound-options');
    returnOptionsContainer = document.getElementById('return-options');
    qualityFilterSelect = document.getElementById('quality-filter');
    timeFilterSelect = document.getElementById('time-filter');
    modal = document.getElementById('journey-modal');
    modalTitle = document.getElementById('modal-title');
    journeySteps = document.getElementById('journey-steps');
    closeModal = document.getElementById('close-modal');
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Initial render
    renderOptions();
});