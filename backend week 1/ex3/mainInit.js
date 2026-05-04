import { Duration } from "./model/Duration.js";
import { RaceResult } from "./model/raceresult.js";
import {RaceScoresService} from "./service/racescoreservice.js";

const raceManager = new RaceScoresService();

raceManager.addRaceResult(
  new RaceResult(
    "participant1",
    "swim",
    Duration.fromMinutesAndSeconds(2, 30)
  )
);

raceManager.addRaceResult(
  new RaceResult(
    "participant1",
    "run",
    Duration.fromMinutesAndSeconds(1, 45)
  )
);

raceManager.addRaceResult(
  new RaceResult(
    "participant2",
    "swim",
    Duration.fromMinutesAndSeconds(3, 15)
  )
);

raceManager.saveToFile("./ex3/data/racescores.json");