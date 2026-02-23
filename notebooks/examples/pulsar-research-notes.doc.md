# CP 1919 Pulsar Signal — Research Notes

## Overview

CP 1919 was the first pulsar ever discovered, found by Jocelyn Bell Burnell in 1967 at the Mullard Radio Astronomy Observatory. Pulsars are rapidly rotating neutron stars that emit beams of electromagnetic radiation — like cosmic lighthouses.

## Key Parameters

- **Period**: 1.337 seconds per rotation
- **Type**: Radio pulsar
- **Discovery**: November 1967
- **Discoverer**: Jocelyn Bell Burnell (initially catalogued by Antony Hewish's team)
- **Data source**: Harold D. Craft, Jr.'s PhD thesis (1970)

## Signal Characteristics

The dataset contains 80 consecutive rotation periods, each with 300 samples spanning approximately 92 milliseconds. The central pulse spike varies slightly between rotations due to interstellar scintillation — the twinkling effect caused by turbulence in the interstellar medium.

## Visualization Technique

The ridgeline plot (sometimes called a "joy plot" after the album) stacks each rotation period vertically. Observable Plot's `fy` facet parameter handles the stacking, creating a 3D-like effect where each pulse appears to emerge from behind the previous one.

### Axes

- **X**: Time within one rotation (~92 ms total)
- **Y**: Signal amplitude (radio intensity)
- **Z**: Rotation number (creates vertical stacking)

## Cultural Impact

This visualization became iconic when graphic designer Peter Saville used it for Joy Division's debut album *Unknown Pleasures* (1979). Saville found the original plot in the *Cambridge Encyclopedia of Astronomy*, inverted the colors, and removed all labels.

The image has since appeared on countless t-shirts and tattoos — often by people who have no idea it represents actual scientific data from a spinning neutron star 2,283 light-years away.

## Tasks

- [x] Load pulsar CSV data
- [x] Create ridgeline visualization
- [x] Document signal parameters
- [ ] Compare with other pulsar datasets
- [ ] Add frequency domain analysis
- [?] Can we get more recent observations of CP 1919?

## References

1. Craft, H. D. Jr. (1970). *Radio Observations of the Pulse Profiles and Dispersion Measures of Twelve Pulsars*. PhD thesis, Cornell University.
2. Bell Burnell, S. J. (1968). *Observation of a Rapidly Pulsating Radio Source*. Nature, 217, 709-713.
3. Bostock, M. Observable notebook: PSR B1919+21 visualization.
