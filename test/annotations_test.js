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

var _ = require('lodash');
var chai = require('chai');
var assert = chai.assert;
var expect = chai.expect;

var annotations = require('../js/plot/util/annotations/annotationdefinitions');

// change to true when you want to view all produced annotations
var logging = false;

describe('annotation definitions', function() {
  describe('main text', function() {
    Object.keys(annotations.MAIN_TEXT).forEach(function(key) {
      describe(key, function() {
        it('should return a string', function() {
          if (logging) {
            console.log('Main text annotation for', key + ':');
            console.log();
            console.log(annotations.MAIN_TEXT[key]('demo', annotations));
            console.log();
          }
          assert.isString(annotations.MAIN_TEXT[key]('demo', annotations));
        });
      });
    });

    describe('default', function() {
      it('should return a string', function() {
        assert.isString(annotations.default());
      });
      it('should have a source when possible', function() {
        var expected = 'We can\'t be 100% certain of the data displayed here because of how Demo reports the data.';
        expect(annotations.default('demo')).to.equal(expected);
      });
    });

    describe('final-basal/fabricated-from-schedule', function() {
      it('should return the final basal text with the source', function() {
        var expected = 'We are estimating the duration of this basal rate using the active basal schedule, because Demo had not yet reported when it ended at the time of upload.';
        expect(annotations.main({code: 'final-basal/fabricated-from-schedule'}, 'demo')).to.equal(expected);
      });
    });

    describe('status/incomplete-tuple', function() {
      it('should return the incomplete tuple text with the source', function() {
        var expected = 'Demo reported this suspend or resume without its matching event, so we can\'t tell how long insulin delivery was suspended.';
        expect(annotations.main({code: 'status/incomplete-tuple'}, 'demo')).to.equal(expected);
      });
    });

    describe('Tandem annotations', function() {
      _.each({
        'tandem/basal/in-progress': 'This basal rate was still being delivered when the data was last uploaded, so it is shown up to the last time Demo reported it.',
        'bolus/extended-in-progress': 'This extended bolus was still being delivered when the data was last uploaded.',
        'tandem/time/estimate-is-pump-clock': 'The time of this data comes from the pump\'s clock, as Demo could not determine the actual time after the pump restarted.',
        'tandem/basal/off-schedule-rate': 'This basal rate does not match the basal schedule rate, so we could not determine how long it lasted.',
        'tandem/basal/flat-rate': 'This basal rate lasted more than 5 days, so we only show the first 5 days of it.',
        'tandem/basal/fabricated-from-occlusion-alarm': 'We have fabricated this suspend from a Demo occlusion alarm; it was not provided directly as basal data.',
        'tandem/basal/temp-without-rate-change': 'We have fabricated this temp basal from its start and stop events, as Demo did not report a change in basal rate.',
      }, function(expected, code) {
        it('should return the exact text for ' + code, function() {
          expect(annotations.main({code: code}, 'demo')).to.equal(expected);
        });
      });
    });
  });

  describe('lead text', function() {
    Object.keys(annotations.LEAD_TEXT).forEach(function(key) {
      describe(key, function() {
        it('should return a string', function() {
          if (logging) {
            console.log('Lead text annotation for', key + ':');
            console.log();
            console.log(annotations.LEAD_TEXT[key]());
            console.log();
          }
          assert.isString(annotations.LEAD_TEXT[key]());
        });
      });
    });
  });

  describe('disabled', function() {
    it('should define an array of disabled annotations', function() {
      expect(annotations.DISABLED).to.eql([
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
      ]);
    });
  });
});
