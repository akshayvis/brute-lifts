"use client";

import { useEffect, useRef, useState } from "react";
import type { Exercise } from "./model";

type Point = [number, number];
// Head, shoulder, elbow, hand, hip, knee, ankle and toe, in that order.
type Pose = [Point, Point, Point, Point, Point, Point, Point, Point];
type Movement = [Pose, Pose];
const standing: Pose = [[100,24],[100,46],[100,73],[100,98],[100,101],[100,131],[100,161],[112,164]];
const seated: Pose = [[84,28],[84,50],[84,74],[100,89],[84,105],[122,106],[122,159],[135,162]];
const lying: Pose = [[36,96],[56,101],[70,78],[71,53],[119,102],[145,121],[145,162],[158,164]];

function adjust(base: Pose, joints: Partial<Record<number, Point>>): Pose {
  return base.map((point, index) => joints[index] ?? point) as Pose;
}

function move(base: Pose, start: Partial<Record<number, Point>>, end: Partial<Record<number, Point>>): Movement {
  return [adjust(base, start), adjust(base, end)];
}

const press = move(lying, {2:[71,104],3:[74,79]}, {2:[66,75],3:[70,47]});
const incline = move(seated, {0:[62,27],1:[74,50],2:[80,76],3:[99,65]}, {0:[62,27],1:[74,50],2:[97,46],3:[124,39]});
const pulldown = move(seated, {2:[99,28],3:[110,10]}, {2:[95,77],3:[109,55]});
const row = move(seated, {2:[112,70],3:[139,73]}, {2:[66,76],3:[94,75]});
const curl = move(standing, {}, {3:[121,52]});
const lateral = move(standing, {}, {2:[127,48],3:[150,48]});
const squat = move(standing, {}, {0:[108,57],1:[100,77],2:[119,84],3:[135,72],4:[80,119],5:[113,133]});
const hinge = move(standing, {3:[107,104]}, {0:[155,58],1:[140,72],2:[136,99],3:[128,126],4:[82,101],5:[103,133]});
const calf = move(standing, {}, {0:[103,17],1:[103,39],2:[103,66],3:[107,92],4:[104,94],5:[104,124],6:[105,154]});
const hip = move(lying, {4:[118,133],5:[142,116]}, {4:[111,102],5:[142,102]});
const rearFly = move(standing, {2:[125,58],3:[150,65]}, {2:[77,49],3:[54,49]});

const motions: Record<string, Movement> = {
  bench: press, dumbbellbench: press, incline, atlantispress: incline,
  declinepress: move(lying,{0:[34,110],1:[56,109],2:[67,114],3:[73,89]},{0:[34,110],1:[56,109],2:[68,84],3:[76,59]}),
  cablefly: move(seated,{2:[60,48],3:[41,48]},{2:[108,51],3:[134,53]}),
  lat: pulldown, front: pulldown, widepulldown: pulldown,
  kneelingpulldown: move(standing,{2:[111,24],3:[119,7],4:[91,98],5:[93,148],6:[63,157],7:[53,159]},{2:[106,76],3:[117,53],4:[91,98],5:[93,148],6:[63,157],7:[53,159]}),
  row, truerow: row, widecablerow: row,
  dbrow: move(standing,{0:[145,59],1:[127,74],2:[127,99],3:[127,126],4:[79,94]},{0:[145,59],1:[127,74],2:[100,78],3:[114,100],4:[79,94]}),
  cablepullover: move(standing,{2:[120,33],3:[143,24]},{2:[104,72],3:[108,99]}),
  dbpullover: move(lying,{2:[42,73],3:[17,77]},{2:[62,76],3:[67,49]}),
  bayesian: move(standing,{2:[92,70],3:[85,94]},{2:[92,70],3:[109,53]}),
  barcurl: curl, hammer: curl, dbhammer: curl,
  inclinecurl: move(seated,{0:[62,28],1:[72,50],2:[70,76],3:[68,100]},{0:[62,28],1:[72,50],2:[70,76],3:[91,56]}),
  preacher: move(seated,{2:[109,72],3:[128,92]},{2:[109,72],3:[105,47]}),
  pushdown: move(standing,{2:[105,72],3:[130,62]},{2:[105,72],3:[106,99]}),
  overhead: move(standing,{2:[110,23],3:[90,48]},{2:[110,23],3:[112,3]}),
  dboverhead: move(seated,{2:[93,22],3:[68,41]},{2:[93,22],3:[94,3]}),
  skullcrusher: move(lying,{2:[62,72],3:[37,75]},{2:[62,72],3:[66,47]}),
  machineextension: move(seated,{2:[110,69],3:[104,49]},{2:[110,69],3:[134,88]}),
  closepushup: move(lying,{0:[34,133],1:[56,139],2:[71,141],3:[58,161],4:[107,145],5:[143,153],6:[173,160],7:[178,164]},{0:[34,103],1:[56,110],2:[56,136],3:[58,161],4:[107,132],5:[143,147],6:[173,160],7:[178,164]}),
  lateral, cablelateral: lateral, dblateral: lateral,
  cableyraise: move(standing, {}, {2:[120,30],3:[140,13]}),
  facepull: move(standing,{2:[127,51],3:[151,49]},{2:[87,53],3:[107,40]}),
  rearfly: rearFly,
  squat, pendulum: squat, gobletsquat: squat, rdl: hinge, dbrdl: hinge,
  legpress: move(seated,{0:[47,59],1:[59,79],4:[82,116],5:[105,81],6:[122,108],7:[130,102]},{0:[47,59],1:[59,79],4:[82,116],5:[120,107],6:[155,101],7:[163,94]}),
  extension: move(seated,{}, {6:[159,114],7:[167,106]}),
  seatedcurl: move(seated,{6:[157,119],7:[167,109]},{6:[106,151],7:[119,158]}),
  horizontalcurl: move(lying,{5:[149,105],6:[179,109],7:[186,119]},{5:[149,105],6:[144,73],7:[154,66]}),
  standingcalf: calf,
  rotary: move(seated,{6:[148,137],7:[163,151]},{6:[148,137],7:[166,135]}),
  horizontalcalf: move(seated,{5:[123,108],6:[159,113],7:[169,127]},{5:[123,108],6:[159,113],7:[174,114]}),
  hip, truehip: hip,
  glute: move(standing,{5:[73,123],6:[70,149],7:[81,154]},{5:[67,109],6:[36,128],7:[43,138]}),
  back: move(seated,{0:[110,48],1:[102,66]},{0:[67,27],1:[72,50]}),
  abs: move(seated,{}, {0:[113,57],1:[104,72],2:[111,88]}),
  reversecrunch: move(lying,{5:[145,76],6:[171,79],7:[180,86]},{4:[111,91],5:[115,61],6:[145,60],7:[151,69]}),
};

const chest = "fGm-ef-4PVk", back = "jLvqKgW-_G8", biceps = "GNO4OtYoCYk";
const triceps = "OpRMRhr0Ycc", legs = "kIXcoivzGf8", shoulders = "SgyUoY0IZ7A";
const tutorials: Record<string, [string, number]> = {
  bench:[chest,107], dumbbellbench:[chest,215], incline:[chest,276], atlantispress:[chest,276],
  declinepress:["cJCfLnTZdOA",0],
  front:["XvDYXlj66V4",0],
  cablefly:[chest,649], lat:[back,239], widepulldown:[back,218],
  kneelingpulldown:[back,248], row:[back,533], truerow:[back,533], widecablerow:[back,577], dbrow:[back,446],
  facepull:[back,590], cablepullover:[back,637], dbpullover:[back,674],
  bayesian:[biceps,628], inclinecurl:[biceps,320], preacher:[biceps,421], barcurl:[biceps,612], dbhammer:[biceps,786], hammer:[biceps,786],
  pushdown:[triceps,129], overhead:[triceps,275], dboverhead:[triceps,348], closepushup:[triceps,779], skullcrusher:[triceps,453],
  machineextension:["dLi01TSjcVY",0], rearfly:["TNbzC3gyVXY",0],
  lateral:[shoulders,426], cablelateral:["QjynyjVAXv0",0], cableyraise:[shoulders,533], dblateral:[shoulders,100],
  pendulum:[legs,307], extension:[legs,425], gobletsquat:["TLez4twy6Qk",0],
  legpress:["mSuoTz8_cwM",0], dbrdl:["mSuoTz8_cwM",0], standingcalf:["mSuoTz8_cwM",0],
  seatedcurl:["PXG69tKDHoc",0], horizontalcurl:["PXG69tKDHoc",0],
  rotary:["sDA4J_8ODaA",0], horizontalcalf:["OvJg06EC2YE",0],
  glute:["LCv5Dh38hpg",0], back:["bADOg7F5dKI",0],
  rdl:["1srqEAPcUCc",0], hip:["0xfdeCBwoYw",0], abs:["_O1xunCfYEM",0], reversecrunch:["tuTC6pE2l9c",0],
};

export function ExerciseGuide({ exercise }: { exercise: Exercise }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    const movement = motions[exercise.id];
    if (!context || !movement) return;
    let frame = 0;
    let start: number | undefined;
    function draw(time: number) {
      if (!context) return;
      start ??= time;
      const blend = playing ? (1 - Math.cos((time - start) * Math.PI / 1200)) / 2 : 1;
      const joints = movement[0].map(([x, y], i) => [
        x + (movement[1][i][0] - x) * blend,
        y + (movement[1][i][1] - y) * blend,
      ]);
      context.clearRect(0, 0, 200, 180);
      context.lineCap = "round";
      context.lineJoin = "round";
      context.strokeStyle = "#738091";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(20, 166);
      context.lineTo(180, 166);
      context.stroke();
      context.strokeStyle = "#e2e8f0";
      context.lineWidth = 5;
      for (const [from, to] of [[1,2],[2,3],[1,4],[4,5],[5,6],[6,7]]) {
        context.beginPath();
        context.moveTo(joints[from][0], joints[from][1]);
        context.lineTo(joints[to][0], joints[to][1]);
        context.stroke();
      }
      context.beginPath();
      context.arc(joints[0][0], joints[0][1], 8, 0, Math.PI * 2);
      context.stroke();
      context.fillStyle = "#c7f36b";
      for (const i of [2,3,5,6]) {
        context.beginPath();
        context.arc(joints[i][0], joints[i][1], 3.5, 0, Math.PI * 2);
        context.fill();
      }
      if (playing) frame = requestAnimationFrame(draw);
    }
    draw(performance.now());
    return () => cancelAnimationFrame(frame);
  }, [exercise.id, playing]);
  const tutorial = tutorials[exercise.id];
  const videoUrl = tutorial
    ? `https://www.youtube.com/watch?v=${tutorial[0]}&t=${tutorial[1]}s`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(exercise.name + " proper form demonstration")}`;
  return (
    <section className="card">
      <h2>Form &amp; setup</h2>
      <div className="exercise-demo">
        <canvas ref={canvas} width={200} height={180} role="img"
          aria-label={`Simplified movement illustration for ${exercise.name}`} />
        <div>
          <button type="button" onClick={() => setPlaying(!playing)}>
            {playing ? "Pause animation" : "Play animation"}
          </button>
          <p>{exercise.tip}</p>
          <a className="exercise-link" href={videoUrl} target="_blank" rel="noopener noreferrer">
            {tutorial ? "Watch the form demo on YouTube ↗" : "Find form demonstrations on YouTube ↗"}
          </a>
        </div>
      </div>
    </section>
  );
}
