import Array "mo:core/Array";

actor {
  // Double quotes require escaping for Texts containing the reserved # character
  var tributes : [Text] = [
    "“Here's to strong women: may we know them, may we be them, may we raise them.”",
    "“Empowered women, empower women.”",
    "“The best kind of friendships lift you higher.”",
    "“When women support each other, incredible things happen.”",
    "“You are powerful, beautiful, brilliant, and brave.”",
    "“A circle of women can be the most powerful force in the world.”",
    "“Behind every successful woman is a tribe of other successful women who have her back.”",
    "“True friends are never apart, maybe in distance but never in heart.”",
    "“Women who support women are the strongest force of change.”",
    "“Your vibe attracts your tribe.”",
    "“Surround yourself with women who would mention your name in a room full of opportunities.”",
  ];

  public query ({ caller }) func getAllTributes() : async [Text] {
    tributes;
  };
};
