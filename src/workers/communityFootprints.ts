/**
 * The registry of the community footprints that Ergogen Web UI bundles: the
 * footprints of @ceoloide and @infused-kim. The engine has none of them, so its
 * worker and the scripts that load it add them with `ergogen.inject`.
 *
 * patch/patch_ergogen.sh fetches both libraries at pinned commits, and fails
 * when one of them lacks a footprint that this file imports. Node runs this
 * file too, through scripts/community-footprints.js, so each import names the
 * file with its extension.
 */
import ceoloideBatteryConnectorJstPh2 from 'ergogen/src/footprints/ceoloide/battery_connector_jst_ph_2.js';
import ceoloideBatteryConnectorMolexPicoEzmate1x02 from 'ergogen/src/footprints/ceoloide/battery_connector_molex_pico_ezmate_1x02.js';
import ceoloideDiodeThtSod123 from 'ergogen/src/footprints/ceoloide/diode_tht_sod123.js';
import ceoloideDisplayNiceView from 'ergogen/src/footprints/ceoloide/display_nice_view.js';
import ceoloideDisplaySsd1306 from 'ergogen/src/footprints/ceoloide/display_ssd1306.js';
import ceoloideLedSk6812miniE from 'ergogen/src/footprints/ceoloide/led_sk6812mini-e.js';
import ceoloideMcuNiceNano from 'ergogen/src/footprints/ceoloide/mcu_nice_nano.js';
import ceoloideMcuSuperminiNrf52840 from 'ergogen/src/footprints/ceoloide/mcu_supermini_nrf52840.js';
import ceoloideMountingHoleNpth from 'ergogen/src/footprints/ceoloide/mounting_hole_npth.js';
import ceoloideMountingHolePlated from 'ergogen/src/footprints/ceoloide/mounting_hole_plated.js';
import ceoloidePowerSwitchSmdSide from 'ergogen/src/footprints/ceoloide/power_switch_smd_side.js';
import ceoloideResetSwitchSmdSide from 'ergogen/src/footprints/ceoloide/reset_switch_smd_side.js';
import ceoloideResetSwitchThtTop from 'ergogen/src/footprints/ceoloide/reset_switch_tht_top.js';
import ceoloideRotaryEncoderEc11Ec12 from 'ergogen/src/footprints/ceoloide/rotary_encoder_ec11_ec12.js';
import ceoloideSwitchChocV1V2 from 'ergogen/src/footprints/ceoloide/switch_choc_v1_v2.js';
import ceoloideSwitchGateronKs27Ks33 from 'ergogen/src/footprints/ceoloide/switch_gateron_ks27_ks33.js';
import ceoloideSwitchMx from 'ergogen/src/footprints/ceoloide/switch_mx.js';
import ceoloideTrrsPj320a from 'ergogen/src/footprints/ceoloide/trrs_pj320a.js';
import ceoloideUtilityErgogenLogo from 'ergogen/src/footprints/ceoloide/utility_ergogen_logo.js';
import ceoloideUtilityFilledZone from 'ergogen/src/footprints/ceoloide/utility_filled_zone.js';
import ceoloideUtilityKeepoutZone from 'ergogen/src/footprints/ceoloide/utility_keepout_zone.js';
import ceoloideUtilityPointDebugger from 'ergogen/src/footprints/ceoloide/utility_point_debugger.js';
import ceoloideUtilityRouter from 'ergogen/src/footprints/ceoloide/utility_router.js';
import ceoloideUtilityText from 'ergogen/src/footprints/ceoloide/utility_text.js';
import infusedKimChoc from 'ergogen/src/footprints/infused-kim/choc.js';
import infusedKimConnMolexPicoEzmate1x02 from 'ergogen/src/footprints/infused-kim/conn_molex_pico_ezmate_1x02.js';
import infusedKimConnMolexPicoEzmate1x05 from 'ergogen/src/footprints/infused-kim/conn_molex_pico_ezmate_1x05.js';
import infusedKimDiode from 'ergogen/src/footprints/infused-kim/diode.js';
import infusedKimIconBat from 'ergogen/src/footprints/infused-kim/icon_bat.js';
import infusedKimMountingHole from 'ergogen/src/footprints/infused-kim/mounting_hole.js';
import infusedKimNiceNanoPretty from 'ergogen/src/footprints/infused-kim/nice_nano_pretty.js';
import infusedKimNiceView from 'ergogen/src/footprints/infused-kim/nice_view.js';
import infusedKimPads from 'ergogen/src/footprints/infused-kim/pads.js';
import infusedKimPointDebugger from 'ergogen/src/footprints/infused-kim/point_debugger.js';
import infusedKimSmd0805 from 'ergogen/src/footprints/infused-kim/smd_0805.js';
import infusedKimSwitchPower from 'ergogen/src/footprints/infused-kim/switch_power.js';
import infusedKimSwitchReset from 'ergogen/src/footprints/infused-kim/switch_reset.js';
import infusedKimText from 'ergogen/src/footprints/infused-kim/text.js';
import infusedKimTrackpointMount from 'ergogen/src/footprints/infused-kim/trackpoint_mount.js';

type Footprint = typeof ceoloideSwitchMx;

type Engine = {
  inject: (type: 'footprint', name: string, footprint: Footprint) => void;
};

/** Each community footprint, by the name that a configuration uses. */
export const communityFootprints: Readonly<Record<string, Footprint>> = {
  'ceoloide/battery_connector_jst_ph_2': ceoloideBatteryConnectorJstPh2,
  'ceoloide/battery_connector_molex_pico_ezmate_1x02':
    ceoloideBatteryConnectorMolexPicoEzmate1x02,
  'ceoloide/diode_tht_sod123': ceoloideDiodeThtSod123,
  'ceoloide/display_nice_view': ceoloideDisplayNiceView,
  'ceoloide/display_ssd1306': ceoloideDisplaySsd1306,
  'ceoloide/led_sk6812mini-e': ceoloideLedSk6812miniE,
  'ceoloide/mcu_nice_nano': ceoloideMcuNiceNano,
  'ceoloide/mcu_supermini_nrf52840': ceoloideMcuSuperminiNrf52840,
  'ceoloide/mounting_hole_npth': ceoloideMountingHoleNpth,
  'ceoloide/mounting_hole_plated': ceoloideMountingHolePlated,
  'ceoloide/power_switch_smd_side': ceoloidePowerSwitchSmdSide,
  'ceoloide/reset_switch_smd_side': ceoloideResetSwitchSmdSide,
  'ceoloide/reset_switch_tht_top': ceoloideResetSwitchThtTop,
  'ceoloide/rotary_encoder_ec11_ec12': ceoloideRotaryEncoderEc11Ec12,
  'ceoloide/switch_choc_v1_v2': ceoloideSwitchChocV1V2,
  'ceoloide/switch_gateron_ks27_ks33': ceoloideSwitchGateronKs27Ks33,
  'ceoloide/switch_mx': ceoloideSwitchMx,
  'ceoloide/trrs_pj320a': ceoloideTrrsPj320a,
  'ceoloide/utility_ergogen_logo': ceoloideUtilityErgogenLogo,
  'ceoloide/utility_filled_zone': ceoloideUtilityFilledZone,
  'ceoloide/utility_keepout_zone': ceoloideUtilityKeepoutZone,
  'ceoloide/utility_point_debugger': ceoloideUtilityPointDebugger,
  'ceoloide/utility_router': ceoloideUtilityRouter,
  'ceoloide/utility_text': ceoloideUtilityText,
  'infused-kim/choc': infusedKimChoc,
  'infused-kim/conn_molex_pico_ezmate_1x02': infusedKimConnMolexPicoEzmate1x02,
  'infused-kim/conn_molex_pico_ezmate_1x05': infusedKimConnMolexPicoEzmate1x05,
  'infused-kim/diode': infusedKimDiode,
  'infused-kim/icon_bat': infusedKimIconBat,
  'infused-kim/mounting_hole': infusedKimMountingHole,
  'infused-kim/nice_nano_pretty': infusedKimNiceNanoPretty,
  'infused-kim/nice_view': infusedKimNiceView,
  'infused-kim/pads': infusedKimPads,
  'infused-kim/point_debugger': infusedKimPointDebugger,
  'infused-kim/smd_0805': infusedKimSmd0805,
  'infused-kim/switch_power': infusedKimSwitchPower,
  'infused-kim/switch_reset': infusedKimSwitchReset,
  'infused-kim/text': infusedKimText,
  'infused-kim/trackpoint_mount': infusedKimTrackpointMount,
};

/**
 * Adds every community footprint to the engine. Call it once, before the
 * engine gets the injections of a user: the last footprint injected under a
 * name wins, so a user can replace a community footprint.
 */
export const registerCommunityFootprints = (engine: Engine): void => {
  for (const [name, footprint] of Object.entries(communityFootprints)) {
    engine.inject('footprint', name, footprint);
  }
};
