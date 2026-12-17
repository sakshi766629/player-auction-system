import { Router } from "express";
import Player from "../models/Player.js";
import Team from "../models/Team.js";
const router = Router();

router.patch("/:id/bid", async (req, res) => {
  try {
    const player = await Player.findById(req.params.id);
    if (!player) return res.status(404).json({ message: "Player not found" });
    if (player.status !== "Available") return res.status(400).json({ message: "This player is not available" });
    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0) return res.status(400).json({ message: "Enter a valid bid amount" });
    player.soldPrice = Math.max(player.soldPrice, player.basePrice) + amount;
    await player.save();
    res.json(player);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.patch("/:id/result", async (req, res) => {
  try {
    const { status, teamId } = req.body;
    if (!["Sold", "Unsold", "Available"].includes(status)) return res.status(400).json({ message: "Invalid auction status" });
    const player = await Player.findById(req.params.id);
    if (!player) return res.status(404).json({ message: "Player not found" });
    if (status === "Sold") {
      if (!teamId) return res.status(400).json({ message: "Select a team for a sold player" });
      const team = await Team.findById(teamId);
      if (!team) return res.status(404).json({ message: "Team not found" });
      const price = Math.max(player.soldPrice, player.basePrice);
      if (team.purse < price) return res.status(400).json({ message: "Team does not have enough purse" });
      team.purse -= price;
      await team.save();
      player.team = team._id;
      player.soldPrice = price;
    } else {
      player.team = null;
    }
    player.status = status;
    await player.save();
    res.json(await player.populate("team", "name"));
  } catch (e) { res.status(400).json({ message: e.message }); }
});
export default router;
