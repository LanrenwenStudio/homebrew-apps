cask "pause-loop" do
  version "1.0.9"
  sha256 "3b1fee6c8be48a847f899201e1030310a3347eaf2403b0b5304eb2c9603e7e0b"

  url "https://github.com/LanrenwenStudio/homebrew-apps/releases/download/pause-loop-v#{version}/pause-loop-#{version}.dmg"
  name "PauseLoop"
  desc "Build a healthier focus and break rhythm"
  homepage "https://lanrenwenstudio.github.io/pauseloop-site/"

  depends_on macos: :sonoma

  app "PauseLoop.app"
end
