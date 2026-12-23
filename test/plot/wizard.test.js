/* global chai */

var d3 = require('d3');
var expect = chai.expect;

var annotation = require('../../js/plot/util/annotations/annotation');
var wizardFactory = require('../../js/plot/wizard');

// Render wizards through the plot with the real annotation plotter, so a test
// sees exactly the icons and text the Daily view draws.
function render(data) {
  var svg = d3.select(document.body).append('svg');
  var parent = svg.append('g');
  parent.append('g').attr('id', 'tidelineAnnotations_bolus');
  var xScale = d3.scale.linear().domain([0, 100]).range([0, 100]);
  var pool = {
    parent: function() { return parent; },
    xScale: function() { return xScale; },
    annotations: function() { return annotation({}, parent); },
    highlight: function() { return { on: function() {}, off: function() {} }; },
  };
  var plot = wizardFactory(pool, {
    yScale: d3.scale.linear().domain([0, 10]).range([100, 0]),
    yScaleCarbs: d3.scale.linear().domain([0, 100]).range([0, 100]),
  });
  parent.append('g').datum(data).call(plot);
}

function popoverTexts(id) {
  var icon = document.querySelector('#annotation_for_' + id + ' circle');
  icon.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
  return Array.from(document.querySelectorAll('.d3-div-data-annotation p')).map(function(p) {
    return p.textContent;
  });
}

function wizard(annotations, bolusAnnotations) {
  return {
    id: 'w1',
    type: 'wizard',
    source: 'tandem',
    normalTime: 50,
    annotations: annotations,
    bolus: { id: 'b1', normal: 2, normalTime: 50, annotations: bolusAnnotations },
  };
}

var IN_PROGRESS = 'This extended bolus was still being delivered when the data was last uploaded.';
var PUMP_CLOCK = 'The time of this data comes from the pump\'s clock, as Tandem could not determine the actual time after the pump restarted.';

describe('wizard plot', function() {
  afterEach(function() {
    d3.select(document.body).selectAll('svg').remove();
  });

  describe('annotations', function() {
    it('shows an annotation that is only on the bolus', function() {
      render([wizard(undefined, [{ code: 'bolus/extended-in-progress' }])]);
      expect(popoverTexts('w1')).to.eql([IN_PROGRESS]);
    });

    it('shows the wizard and bolus annotations together, without repeating a shared one', function() {
      render([wizard(
        [{ code: 'tandem/time/estimate-is-pump-clock' }],
        [{ code: 'bolus/extended-in-progress' }, { code: 'tandem/time/estimate-is-pump-clock' }]
      )]);
      expect(popoverTexts('w1')).to.eql([PUMP_CLOCK, IN_PROGRESS]);
    });

    it('draws no icon when neither is annotated', function() {
      render([wizard(undefined, undefined)]);
      expect(document.querySelector('#wizard_group_w1')).to.not.equal(null);
      expect(document.querySelector('#annotation_for_w1')).to.equal(null);
    });

    it('leaves the plotted datum unchanged', function() {
      var datum = wizard(undefined, [{ code: 'bolus/extended-in-progress' }]);
      render([datum]);
      expect(datum.annotations).to.equal(undefined);
    });
  });
});
