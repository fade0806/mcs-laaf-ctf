(function () {
  var RED = "#f22d3d";
  var BLUE = "#8ec8ff";

  function svgEl(name) {
    return document.createElementNS("http://www.w3.org/2000/svg", name);
  }

  function chart(host, seriesList) {
    if (host.dataset.nustGraph === "1" && !host.querySelector("canvas")) return;
    host.dataset.nustGraph = "1";
    host.querySelectorAll("canvas, .spinner, .fa-circle-notch, div").forEach(function (node) {
      if (node.classList && node.classList.contains("nust-graph-wrap")) return;
      node.remove();
    });
    var wrap = host.querySelector(".nust-graph-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "nust-graph-wrap";
      host.appendChild(wrap);
    }
    var w = 960;
    var h = 300;
    var pad = 42;
    var svg = svgEl("svg");
    svg.setAttribute("class", "nust-graph");
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    var times = [];
    var maxY = 1;
    seriesList.forEach(function (series) {
      series.points.forEach(function (point) {
        times.push(point.t);
        if (point.y > maxY) maxY = point.y;
      });
    });
    if (!times.length) {
      wrap.textContent = "";
      wrap.appendChild(svg);
      return;
    }
    var minT = Math.min.apply(null, times);
    var maxT = Math.max.apply(null, times);
    if (minT === maxT) maxT = minT + 1;
    function x(t) { return pad + ((t - minT) / (maxT - minT)) * (w - pad * 2); }
    function y(v) { return h - pad - (v / maxY) * (h - pad * 2); }
    var grid = svgEl("path");
    grid.setAttribute("d", "M" + pad + " " + pad + " V" + (h - pad) + " H" + (w - pad));
    grid.setAttribute("fill", "none");
    grid.setAttribute("stroke", "rgba(142,200,255,0.35)");
    svg.appendChild(grid);
    seriesList.forEach(function (series, index) {
      if (!series.points.length) return;
      var color = index % 2 === 0 ? RED : BLUE;
      var line = series.points.map(function (point, i) {
        return (i ? "L" : "M") + x(point.t) + " " + y(point.y);
      }).join(" ");
      var area = svgEl("path");
      area.setAttribute("d", line + " L" + x(series.points[series.points.length - 1].t) + " " + (h - pad) + " L" + x(series.points[0].t) + " " + (h - pad) + " Z");
      area.setAttribute("fill", index % 2 === 0 ? "rgba(242,45,61,0.16)" : "rgba(142,200,255,0.16)");
      svg.appendChild(area);
      var stroke = svgEl("path");
      stroke.setAttribute("d", line);
      stroke.setAttribute("fill", "none");
      stroke.setAttribute("stroke", color);
      stroke.setAttribute("stroke-width", "3");
      svg.appendChild(stroke);
    });
    wrap.textContent = "";
    wrap.appendChild(svg);
  }

  function fromTable(root) {
    var table = Array.prototype.find.call(root.querySelectorAll("table"), function (item) {
      var head = item.querySelector("thead");
      return head && /challenge/i.test(head.textContent) && /value/i.test(head.textContent);
    });
    if (!table) return [];
    var sum = 0;
    var points = [{ t: Date.now() - 60000, y: 0 }];
    Array.prototype.forEach.call(table.querySelectorAll("tbody tr"), function (row) {
      var cells = Array.prototype.map.call(row.children, function (cell) { return cell.textContent.trim(); });
      var value = Number(cells[2]);
      var time = Date.parse(cells[3]);
      if (!Number.isFinite(value) || !Number.isFinite(time)) return;
      sum += value;
      points.push({ t: time, y: sum });
    });
    return points.length > 1 ? [{ name: "Score", points: points }] : [];
  }

  function drawLocal() {
    document.querySelectorAll('[x-data="UserGraphs"] #score-graph, [x-data="TeamGraphs"] #score-graph').forEach(function (host) {
      if (host.dataset.nustGraph === "1" && !host.querySelector("canvas")) return;
    host.dataset.nustGraph = "1";
      chart(host, fromTable(document));
    });
  }

  function drawBoard() {
    var host = document.querySelector("#scoreboard") && document.querySelector("#score-graph");
    if (!host || (host.dataset.nustGraph === "1" && !host.querySelector("canvas"))) return;
    fetch("/api/v1/scoreboard/top/10", { credentials: "same-origin" })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (payload) {
        if (!payload || !payload.data) return;
        var series = Object.keys(payload.data).map(function (key) {
          var team = payload.data[key];
          var sum = 0;
          var points = (team.solves || []).map(function (solve) {
            sum += Number(solve.value) || 0;
            return { t: Date.parse(solve.date), y: sum };
          }).filter(function (point) { return Number.isFinite(point.t); });
          if (points.length) points.unshift({ t: points[0].t - 60000, y: 0 });
          return { name: team.name, points: points };
        }).filter(function (series) { return series.points.length; });
        chart(host, series);
      })
      .catch(function () {});
  }

  function hiddenTeams() {
    var hidden = {};
    var box = document.getElementById("nust-team-picks");
    if (!box) return hidden;
    box.querySelectorAll("button[aria-pressed='false']").forEach(function (btn) {
      hidden[btn.dataset.team] = true;
    });
    return hidden;
  }

  function teamPicks() {
    var box = document.getElementById("nust-team-picks");
    if (!box) return;
    var names = Array.prototype.map.call(document.querySelectorAll("#scoreboard .nust-standing"), function (row) {
      var label = row.querySelector("span");
      return label ? label.textContent.replace(/\s+/g, " ").trim() : "";
    }).filter(Boolean);
    if (box.dataset.names === names.join("|") && box.childElementCount) return;
    var off = hiddenTeams();
    box.dataset.names = names.join("|");
    box.textContent = "";
    names.forEach(function (name) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nust-pick";
      btn.dataset.team = name;
      btn.setAttribute("aria-pressed", off[name] ? "false" : "true");
      btn.textContent = name;
      btn.addEventListener("click", function () {
        var on = btn.getAttribute("aria-pressed") === "true";
        btn.setAttribute("aria-pressed", on ? "false" : "true");
        limitStandings();
      });
      box.appendChild(btn);
    });
  }

  function limitStandings() {
    teamPicks();
    var select = document.getElementById("nust-limit");
    if (!select) return;
    var count = Number(select.value);
    var hidden = hiddenTeams();
    var shown = 0;
    document.querySelectorAll("#scoreboard .nust-standing").forEach(function (row) {
      var label = row.querySelector("span");
      var name = label ? label.textContent.replace(/\s+/g, " ").trim() : "";
      if (hidden[name]) {
        row.hidden = true;
        return;
      }
      shown += 1;
      row.hidden = count > 0 && shown > count;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    drawLocal();
    var limit = document.getElementById("nust-limit");
    if (limit) limit.addEventListener("change", limitStandings);
    var main = document.querySelector("main");
    if (!main) return;
    new MutationObserver(function () {
      drawLocal();
      limitStandings();
    }).observe(main, { childList: true, subtree: true });
    limitStandings();
  });
})();
