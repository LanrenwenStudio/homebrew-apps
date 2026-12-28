cask "paw-far" do
  version "0.3.0"
  sha256 "504778934ad163388c0dd92eee8f5056100fe41124fbd0e7a35d45683ed2535d"

  url "https://github.com/LanrenwenStudio/homebrew-apps/releases/download/paw-far-v#{version}/paw-far-#{version}.dmg"
  name "PawFar"
  desc "Tactile eye-rest paw companion for your Mac menu bar"
  homepage "https://pawfar.lanrenwen.com/"

  depends_on macos: :sonoma

  app "PawFar.app"

  uninstall quit: "com.lanrenwen.pawfar"

  zap trash: [
    "~/Library/Preferences/com.lanrenwen.pawfar.plist",
  ]
end
