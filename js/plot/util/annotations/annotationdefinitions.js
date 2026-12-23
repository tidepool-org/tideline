/*
 * == BSD2 LICENSE ==
 * Copyright (c) 2014, Tidepool Project
 *
 * This program is free software; you can redistribute it and/or modify it under
 * the terms of the associated License, which is identical to the BSD 2-Clause
 * License as published by the Open Source Initiative at opensource.org.
 *
 * This program is distributed in the hope that it will be useful, but WITHOUT
 * ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS
 * FOR A PARTICULAR PURPOSE. See the License for more details.
 *
 * You should have received a copy of the License along with this program; if
 * not, you can obtain one from Tidepool Project at tidepool.org.
 * == BSD2 LICENSE ==
 */

// You can view the full text of each annotation by running mocha test/annotations_test.js
var i18next = require('i18next');
var t = i18next.t.bind(i18next);

var format = require('../../../data/util/format');

var definitions = {
  DISABLED: [
    'basal/auto',
    'bg/out-of-range',
    'medtronic600/smbg/bg-reading-received',
    'medtronic600/smbg/user-accepted-remote-bg',
    'medtronic600/smbg/user-rejected-remote-bg',
    'medtronic600/smbg/remote-bg-acceptance-screen-timeout',
    'medtronic600/smbg/bg-si-pass-result-recd-frm-gst',
    'medtronic600/smbg/bg-si-fail-result-recd-frm-gst',
    'medtronic600/smbg/bg-sent-for-calib',
    'medtronic600/smbg/user-rejected-sensor-calib',
    'medtronic600/smbg/entered-in-bg-entry',
    'medtronic600/smbg/entered-in-meal-wizard',
    'medtronic600/smbg/entered-in-bolus-wizard',
    'medtronic600/smbg/entered-in-sensor-calib',
    'medtronic600/smbg/entered-as-bg-marker',
    'medtronic/wizard/carb-to-exchange-ratio-deconverted',
    'wizard/target-automated',
    'tandem/pumpSettingsOverride/fabricated-from-new-day',
  ],
  LEAD_TEXT: {
    'stats-insufficient-data': function() {
      return t('Why is this grey?');
    },
    'stats-how-calculated': function() {
      return t('What is this?');
    }
  },
  MAIN_TEXT: {
    'bg/out-of-range': function(source, defs) {
      source = defs.sourceText(source);
      return t('This BG value was above or below {{source}}\'s threshold for reporting a numerical value. Your actual BG value was higher or lower than displayed.', {source: source});
    },
    'animas/bolus/extended-equal-split': function(source, defs) {
      source = defs.sourceText(source);
      return t("{{source}} pumps don\'t capture the details of how combo boluses are split between the normal and extended amounts.", {source: source});
    },
    'animas/out-of-sequence': function(source, defs) {
      source = defs.sourceText(source);
      return t("If the data here overlaps, it's because the date/time was changed and {{source}} pumps don\'t capture when this happened.", {source: source});
    },
    'animas/basal/flat-rate': function(source, defs) {
      return t('This basal rate was running for longer than 5 days, which we cannot display.');
    },
    'animas/bolus/unknown-duration': function(source, defs) {
      source = defs.sourceText(source);
      return t('We know this bolus was canceled, but {{source}} pumps do not capture exactly when.', {source: source});
    },
    'animas/basal/marked-suspended-from-alarm': function(source, defs) {
      return t('This suspend happened because of one of the following alarms - no power, occlusion, auto-off, or no insulin.');
    },
    'carelink/basal/fabricated-from-schedule': function(source, defs) {
      source = defs.sourceText(source);
      return t('We are calculating the basal rates here using the active basal schedule in your pump settings (and applying the percentage of an active temp basal where applicable), but {{source}} did not directly provide us with these rate changes.', {source: source});
    },
    'carelink/basal/fabricated-from-suppressed': function(source, defs) {
      source = defs.sourceText(source);
      return t('We are deriving the basal rate to display here assuming that your pump resumed to the basal that was active before the pump was suspended, but {{source}} did not directly provide us with this rate change.', source);
    },
    'carelink/basal/off-schedule-rate': function(source, defs) {
      source = defs.sourceText(source);
      return t('You may have changed pumps recently - perhaps because you had to have your pump replaced due to malfuction. As a result of how {{source}} reports the data, we can\'t be 100% certain of your basal rate here.', {source: source});
    },
    'carelink/bolus/missing-square-component': function(source, defs) {
      source = defs.sourceText(source);
      return t('Because of how {{source}} reports bolus data, normal and square-wave boluses may not be properly combined to appear as a dual-wave bolus.', {source: source});
    },
    'carelink/wizard/long-search': function(source, defs) {
      source = defs.sourceText(source);
      return t('Because of how {{source}} reports bolus and wizard data, we can\'t be 100% certain that the bolus wizard information here (e.g., carbs, suggested dose) corresponds with the bolus.', {source: source});
    },
    'insulet/basal/fabricated-from-schedule': function(source, defs) {
      source = defs.sourceText(source);
      return t('We are estimating the duration of the basal rate here using the basal schedule active at download, but {{source}} did not directly provide us with this information.', {source: source});
    },
    'insulet/bolus/split-extended': function(source, defs) {
      source = defs.sourceText(source);
      return t('Because {{source}} represents extended boluses that cross midnight as two boluses, this bolus could be part of a dual-wave bolus, not an independent square-wave bolus as represented here.', {source: source});
    },
    'medtronic/basal/fabricated-from-schedule': function(source, defs) {
      source = defs.sourceText(source);
      return t('We are calculating the basal rates here using the active basal schedule in your pump settings (and applying the percentage of an active temp basal where applicable), but {{source}} did not directly provide us with these rate changes.', {source: source});
    },
    'medtronic/basal/time-change': function(source, defs) {
      return t('Because there was a time change during this basal, we split the basal into two segments.');
    },
    'medtronic/basal/one-second-gap': function(source, defs) {
      source = defs.sourceText(source);
      return t('This basal was extended by one second because the duration and time reported by {{source}} do not match up exactly.', {source: source});
    },
    'tandem/basal/fabricated-from-new-day': function(source, defs) {
      source = defs.sourceText(source);
      return t('We have fabricated this basal segment from a {{source}} new day event; it was not provided directly as basal data', {source: source});
    },
    'tandem/basal/in-progress': function(source, defs) {
      source = defs.sourceText(source);
      return t('This basal rate was still being delivered when the data was last uploaded, so it is shown up to the last time {{source}} reported it.', {source: source});
    },
    'tandem/basal/off-schedule-rate': function() {
      return t('This basal rate does not match the basal schedule rate, so we could not determine how long it lasted.');
    },
    'tandem/basal/flat-rate': function() {
      return t('This basal rate lasted more than 5 days, so we only show the first 5 days of it.');
    },
    'tandem/basal/fabricated-from-occlusion-alarm': function(source, defs) {
      source = defs.sourceText(source);
      return t('We have fabricated this suspend from a {{source}} occlusion alarm; it was not provided directly as basal data.', {source: source});
    },
    'tandem/basal/temp-without-rate-change': function(source, defs) {
      source = defs.sourceText(source);
      return t('We have fabricated this temp basal from its start and stop events, as {{source}} did not report a change in basal rate.', {source: source});
    },
    'tandem/time/estimate-is-pump-clock': function(source, defs) {
      source = defs.sourceText(source);
      return t("The time of this data comes from the pump's clock, as {{source}} could not determine the actual time after the pump restarted.", {source: source});
    },
    'tandem/pumpSettingsOverride/estimated-duration': function(source, defs) {
      source = defs.sourceText(source);
      return t('We have estimated the duration of this override; it was not provided directly by {{source}}', {source: source});
    },
    'basal/intersects-incomplete-suspend': function() {
      return t("Within this basal segment, we are omitting a suspend event that didn't end. This may have resulted from changing the date & time settings on the device or switching to a new device. As a result, this basal segment may be inaccurate.");
    },
    'basal/mismatched-series': function() {
      return t("A basal rate segment may be missing here because it wasn't reported to the Tidepool API in sequence. We can't be 100% certain of your basal rate here.");
    },
    'basal/unknown-duration': function(source, defs) {
      return t('Because of how {{source}} reports the data, we could not determine the duration of this basal rate segment.', {source: source});
    },
    'final-basal/fabricated-from-schedule': function(source, defs) {
      source = defs.sourceText(source);
      return t('We are estimating the duration of this basal rate using the active basal schedule, because {{source}} had not yet reported when it ended at the time of upload.', {source: source});
    },
    'status/incomplete-tuple': function(source, defs) {
      source = defs.sourceText(source);
      return t("{{source}} reported this suspend or resume without its matching event, so we can't tell how long insulin delivery was suspended.", {source: source});
    },
    'stats-insufficient-data': function() {
      return t('There is not enough data to show this statistic.');
    },
    'stats-how-calculated-ratio': function() {
      return t('Basal insulin keeps your glucose within your target range when you are not eating.  Bolus insulin is mostly used to cover the carbohydrates you eat or to bring a high glucose back into your target range. This ratio allows you to compare how much of the insulin you are taking is used for each purpose. We will only show numbers if there is enough basal data - 24 hours in the one day view and 7 days in the two week view.');
    },
    'stats-how-calculated-range-cbg': function() {
      return t('With diabetes, any time in range is hard to achieve! This shows the percentage of time your CGM was in range, which can help you see how you are doing overall. We will only show a number if there is enough data - readings for at least 75% of the day in the one day view, and 75% of the day for at least half of the days shown in the two week view.');
    },
    'stats-how-calculated-range-smbg': function() {
      return t('With diabetes, any reading in range is hard to achieve! If you don’t wear a CGM or don’t have enough CGM data, this shows how many of your fingerstick readings were in range, which can help you see how you are doing overall. We will only show a number if there is enough data - at least 4 readings in the one day view, and at least 4 readings for at least half of the days shown in the two week view.');
    },
    'stats-how-calculated-average-cbg': function() {
      return t('To get one number that gives you a rough idea of your glucose level we add together all of the CGM glucose readings you have and then divide them by the number of glucose readings. We will only show a number if there is enough data - readings for at least 75% of the day in the one day view, and readings for at least 75% of the day for at least half of the days shown in the two week view.');
    },
    'stats-how-calculated-average-smbg': function() {
      return t('If you don’t wear a CGM or don’t have enough CGM data, to get one number that gives you a rough idea of your glucose level, we add together all of the fingerstick readings you have and then divide them by the number of readings. We will only show a number if there is enough data - at least 4 readings in the one day view, and at least 4 readings for at least half of the days shown in the two week view.');
    },
    'spring-forward': function() {
      return t('Spring forward! You may see your data overlap. Make sure you update the time on all your devices.');
    },
    'time-change': function() {
      return t('The date and/or time settings of your device were changed recently, and this datum may overlap in the timeline display with other data from the same device.');
    },
    'bolus/extended-in-progress': function() {
      return t('This extended bolus was still being delivered when the data was last uploaded.');
    },
    'bolus/mutable': function() {
      return t('Confirmation of bolus delivery pending. Actual delivered amount may differ after completion is confirmed.');
    }
  },
  default: function(source) {
    if (source == null) {
      return t("We can't be 100% certain of the data displayed here.");
    }
    var a = t("We can't be 100% certain of the data displayed here because of how ");
    var b = t(' reports the data.');
    return this.stitch(a, b, source);
  },
  main: function(annotation, source) {
    var a, b;
    if (this.MAIN_TEXT[annotation.code] != null) {
      return this.MAIN_TEXT[annotation.code](source, this);
    }
    else {
      return this.default(source);
    }
  },
  stitch: function(a, b, source) {
    var sourceText = source === 'carelink' ? ' CareLink' : format.capitalize(source);
    return a + sourceText + b;
  },
  sourceText: function(source) {
    return source === 'carelink' ? ' CareLink' : format.capitalize(source);
  },
  lead: function(code) {
    code = code || '';
    if (this.LEAD_TEXT[code] != null) {
      return this.LEAD_TEXT[code]();
    }
    else {
      return false;
    }
  }
};

module.exports = definitions;
