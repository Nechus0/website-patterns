/* @ds-bundle: {"format":4,"namespace":"WebsitePatterns","components":[{"name":"A1_Spalten"},{"name":"A2_Inhaltsraster"},{"name":"A3_AppGeruest"},{"name":"A4_Header"},{"name":"A5_Hero"},{"name":"A6_Footer"},{"name":"B1_Menues"},{"name":"B2_Seitenleiste"},{"name":"B3_MobileNavigation"},{"name":"B4_Orientierung"},{"name":"C1_Buttons"},{"name":"C2_ButtonStile"},{"name":"D1_Textfelder"},{"name":"D2_Auswahlfelder"},{"name":"D3_Fehleranzeige"},{"name":"E1_Icons"},{"name":"E2_Iconset"},{"name":"F1_Toolbar"},{"name":"F2_Filterleiste"},{"name":"G1_Einstellungsseite"},{"name":"G2_Einstellungszeilen"},{"name":"H1_Dialoge"},{"name":"H2_Meldungen"}]} */
// Website-Patterns: reine HTML/CSS-Muster. Dieses Bundle registriert nur den Namensraum und die Reihenfolge.
(function () {
  var names = ["A1_Spalten", "A2_Inhaltsraster", "A3_AppGeruest", "A4_Header", "A5_Hero", "A6_Footer", "B1_Menues", "B2_Seitenleiste", "B3_MobileNavigation", "B4_Orientierung", "C1_Buttons", "C2_ButtonStile", "D1_Textfelder", "D2_Auswahlfelder", "D3_Fehleranzeige", "E1_Icons", "E2_Iconset", "F1_Toolbar", "F2_Filterleiste", "G1_Einstellungsseite", "G2_Einstellungszeilen", "H1_Dialoge", "H2_Meldungen"];
  var ns = {};
  names.forEach(function (n) { ns[n] = function () { return null; }; });
  window.WebsitePatterns = ns;
})();
