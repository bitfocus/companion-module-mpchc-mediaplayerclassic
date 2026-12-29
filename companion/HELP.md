# Media Player Classic

Controls Media Player Classic (MPC-HC) through its web interface.

## Setup

1. In the player, open View > Options > Player > Web Interface.
2. Turn on **Listen on port**. The default port is 13579.
3. If Companion runs on another computer, turn off **Allow access from localhost only** and allow the port in the firewall.
4. Enter the address of the computer and the port in this connection.

## Actions

There is an action and a ready-made button for each command: files, view, pan and scan, playback, volume, navigation, audio and subtitles, and more.

Commands that open a window, such as Open File, open it on the computer with the player.
The player may not answer again until that window is closed.

## If a button does something else than its name

Before version 2.0.0, 44 commands had the wrong name.
For example, **Next** went to the previous chapter, and **Next Audio** opened the filters menu.
The names now match what the player does. Your existing buttons still send the same command as before, so choose the action again if a button does the wrong thing.

## Limits

- There are no feedbacks or variables.
- MPC-BE uses mostly the same commands, but some differ.
