// ============================================================
// SuperCoach Data Extractor v5 — Correct Breakevens
// ============================================================
// Paste in Console on the SuperCoach Players page
// Uses reverse-engineered BE formula (magic number: 5280)
// ============================================================

(async function() {
  console.log('🏈 SC Data Extractor v5 — Accurate BEs...');
  
  const base = 'https://www.supercoach.com.au/2026/api/afl/classic/v1/players-cf?embed=notes%2Codds%2Cplayer_stats%2Cpositions&round=1&xredir=1';
  const r = await fetch(base, {credentials: 'include'});
  const players = await r.json();
  console.log(`Fetched ${players.length} players`);
  
  const MAGIC = 5280;
  
  function calcBE(price, games, totalPts) {
    if (games === 0 || price === 0) return Math.round(price / MAGIC * 3); // estimate for DNP
    if (games >= 2) return Math.floor(price / 1760) - totalPts;          // floor(3P/5280) - total
    return Math.ceil(2 * price / MAGIC) - totalPts;                       // ceil(2P/5280) - total
  }
  
  let csv = [
    'Name','Team','Position','Price','Games','Total Points','Average',
    'Breakeven','Avg vs BE','Price Rising',
    'Previous Avg','Previous Games',
    'Avg3','Avg5','Ownership %',
    'Rd 2 Opp','Rd 2 H/A','Rd 3 Opp','Rd 3 H/A','Rd 4 Opp','Rd 4 H/A',
    'Next Venue','Venue Avg','Opp Avg Against',
    'Price Change','Total Price Change',
    'Kicks','Handballs','Marks','Tackles','Goals','Behinds','Hitouts',
    'Minutes Played','Points Per Min',
    'Injury Status','Active'
  ].join(',') + '\n';
  
  players.forEach(p => {
    const name = p.first_name + ' ' + p.last_name;
    const team = p.team?.abbrev || '';
    const pos = (p.positions || []).map(x => x.position).join('/');
    const s = (p.player_stats && p.player_stats[0]) || {};
    
    const price = s.price || 0;
    const games = s.total_games || 0;
    const totalPts = s.total_points || 0;
    const avg = games > 0 ? (totalPts / games).toFixed(1) : '0';
    
    const be = calcBE(price, games, totalPts);
    const avgVsBe = games > 0 ? (parseFloat(avg) - be).toFixed(1) : 'DNP';
    const rising = games > 0 ? (parseFloat(avg) > be ? 'RISING' : parseFloat(avg) < be ? 'FALLING' : 'FLAT') : '';
    
    const prevAvg = p.previous_average || 0;
    const prevGames = p.previous_games || 0;
    const avg3 = s.avg3 || '';
    const avg5 = s.avg5 || '';
    const owned = s.owned ? (s.owned * 100).toFixed(2) : '0';
    
    const opp1 = s.opp1?.abbrev || '';
    const opp1h = s.opp1h === 1 ? 'Home' : s.opp1h === 0 ? 'Away' : '';
    const opp2 = s.opp2?.abbrev || '';
    const opp2h = s.opp2h === 1 ? 'Home' : s.opp2h === 0 ? 'Away' : '';
    const opp3 = s.opp3?.abbrev || '';
    const opp3h = s.opp3h === 1 ? 'Home' : s.opp3h === 0 ? 'Away' : '';
    
    const venue = s.ven1?.display_name || s.ven1?.short_name || '';
    const venAvg = s.venavg || '';
    const oppAvg = s.oppavg || '';
    
    const priceChange = s.price_change || 0;
    const totalPriceChange = s.total_price_change || 0;
    
    const kicks = s.total_kicks || 0;
    const handballs = s.total_handballs || 0;
    const marks = s.total_marks || 0;
    const tackles = s.total_tackles || 0;
    const goals = s.total_goals || 0;
    const behinds = s.total_behinds || 0;
    const hitouts = s.total_hitouts || 0;
    const minutes = s.total_minutes_played || 0;
    const ppm = s.total_points_per_min ? s.total_points_per_min.toFixed(3) : '';
    const injury = p.injury_suspension_status_text || '';
    const active = p.active ? 'Yes' : 'No';
    
    const row = [
      `"${name}"`,`"${team}"`,`"${pos}"`,price,games,totalPts,avg,
      be,avgVsBe,`"${rising}"`,prevAvg,prevGames,
      avg3,avg5,owned,
      `"${opp1}"`,`"${opp1h}"`,`"${opp2}"`,`"${opp2h}"`,`"${opp3}"`,`"${opp3h}"`,
      `"${venue}"`,venAvg,oppAvg,
      priceChange,totalPriceChange,
      kicks,handballs,marks,tackles,goals,behinds,hitouts,
      minutes,ppm,
      `"${injury}"`,`"${active}"`
    ].join(',');
    
    csv += row + '\n';
  });
  
  const blob = new Blob([csv], {type: 'text/csv'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'sc_full_data_' + new Date().toISOString().slice(0,10) + '.csv';
  a.click();
  console.log('✅ CSV downloaded with ' + players.length + ' players and accurate BEs!');
})();
