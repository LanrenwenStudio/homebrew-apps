cask "key-launch" do
  version "1.4.1"
  sha256 "3d742318ce1268fee5942fb01c20ebe27220dc47f108a45af25ab1374bc52bbd"

  url "https://github.com/LanrenwenStudio/homebrew-apps/releases/download/key-launch-v#{version}/key-launch-#{version}.dmg"
  name "KeyLaunch"
  desc "Launch apps with global keyboard shortcuts"
  homepage "https://keylaunch.lanrenwen.com/"

  depends_on :macos

  app "KeyLaunch.app"
end
