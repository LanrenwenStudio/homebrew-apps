cask "paw-far" do
  version "0.4.3"
  sha256 "b4bc6627671f39b51b11b11eeeb87b0ecbece248e7e5318058d7d2e81a2c8f06"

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
