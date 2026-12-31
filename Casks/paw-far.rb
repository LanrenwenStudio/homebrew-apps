cask "paw-far" do
  version "0.4.4"
  sha256 "000eecf65a3cf86f2266e2161e2bca3b096f50ec3952157cbd3e4bcb1c21e4b4"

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
