
export ZSH="$HOME/.oh-my-zsh"


ZSH_THEME="ewk"

plugins=(git)

source $ZSH/oh-my-zsh.sh


export EDITOR='nvim'
export GTK_THEME="Colloid-Dark-Gruvbox"
export GTK_ICON_THEME="Gruvbox Plus Dark"
export GTK_FONT_NAME="JetBrainsMono Nerd Font Mono Light 14"
export config_path=/home/bailey/.config

alias kb="cd /run/media/bailey/cake62"
#this is for a keyboard syncing feature
export keeb="cake62"
export keebver="alpha"

alias kbs=""
alias v="nvim"
alias sark="ssh -v -i /home/bailey/.ssh/id_ed25519 sark@192.168.0.41"
alias sarkftp="sftp sark@192.168.0.41"
alias aries="ssh aries@192.168.0.31"
alias ariesftp="sftp aries@192.168.0.31"
alias loki="ssh bailey@192.168.0.105"
alias lokiftp="sftp bailey@192.168.0.105"
alias deck="ssh deck@192.168.0.98"
alias deckftp="sftp deck@192.168.0.98"
alias b="~/shellscripts/budget.sh"
alias p="sudo pacman -S"
alias y="yay -S"
alias d="dict"
alias ts="~/shellscripts/sersync.sh"
alias edit="nvim ~/.zshrc"
alias nitro="nitrogen ~/Pictures/Wallpapers"
alias pipes="~/shellscripts/pipes.sh -c 3,4,5,6 -p 3 -r 4000"
alias rain="~/shellscripts/rain.sh"
alias clock="tty-clock -ctB -C6"
alias work="cd /run/media/bailey/USB\ DISK/Work/WIP; clear; ls"
alias send="~/shellscripts/works.sh"
alias down="~/shellscripts/workd.sh"
alias off="~/shellscripts/shutdown.sh"
alias nap="sleep 1; xset dpms force off"
alias sn="nvim ~/Documents/sysneeds"
alias crime="clear; sudo openvpn /etc/openvpn/client/client.conf"
alias uz="fastjar xvf"
alias wmnt="sudo mount /dev/sda3 ~/Windows; cd Windows/Users/dev/Desktop;"
alias uwmnt="cd; sudo umount /dev/sda3"
alias upc="sudo ~/shellscripts/updatecleanup.sh"
alias vh="nvim ~/.config/hypr/hyprland.conf"
alias ers="~/shellscripts/erswap.sh"
alias vmc="sudo ~/shellscripts/vmcopy.sh"
alias vmm="sudo ~/shellscripts/vmmnt.sh"
alias gtkfix="xhost si:localuser:root"
alias sffix="sudo sysctl kernel.split_lock_mitigate=0"
alias brcu="cp -R ~/.config/r2modmanPlus-local/BombRushCyberfunk/profiles/base/* /nvme/games/steam/steamapps/common/BombRushCyberfunk"
alias grvc="fim ~/Pictures/clrgrv.png"
alias reshade="~/shellscripts/reshade-linux.sh"
alias sdsync="~/shellscripts/sdsync.sh"
alias dq="~/shellscripts/quickdown.sh"
alias sq="~/shellscripts/quickup.sh"
alias globe="~/shellscripts/animation/globe.sh"
alias rice="~/shellscripts/riceswap.sh"
alias commit="git commit -a"
alias push="git push"
alias f="fastfetch"
alias cs="~/shellscripts/cs2.sh"
alias gi="~/shellscripts/gimp.sh"
alias tm="~/shellscripts/tekkeniconmove.sh"
alias poe="~/shellscripts/poetrade.sh"


###work aliases
alias j="clear; cd ~/Work/workgit; git checkout bailey-work; echo ""; cat ~/Work/won/workingon; ls;"
alias we="nvim ~/Work/won/workingon"
alias wep="cd ~/Work/won; git commit -a -m 'update'; git push;"
alias help="cat ~/Projects/rice/tokyonightwork/help"
alias dv7="ssh -i ~/.ssh/id_billy bcrowe@dv7"
alias dv7t="ssh ramstst@dv7"
alias s80="ssh bcrowe@s80"
alias dv7ftp="sftp -i ~/.ssh/id_billy bcrowe@dv7"
alias s80ftp="sftp bcrowe@s80"
alias tstup="~/shellscripts/scriptdeploy.sh ramstst"
alias devup="~/shellscripts/scriptdeploy.sh ramsdev"
alias qaup="~/shellscripts/scriptdeploy.sh ramsqa"
alias prdup="~/shellscripts/scriptdeploy.sh ramsprd"
alias jesta="~/shellscripts/jesta.sh"


eval "$(ssh-agent -s)" > /dev/null
ssh-add ~/.ssh/gitkey 2>/dev/null
ssh-add ~/.ssh/id_ed25519 2>/dev/null
#fastfetch
#pfetch



###this is what executes your Hyprland, do not remove :) 
if [[ "$(tty)" == "/dev/tty1" ]]; then
    exec Hyprland &>/dev/null
fi

export PATH=$PATH:/home/bailey/.spicetify
export XDG_CURRENT_DESKTOP=Hyprland
export XDG_SESSION_TYPE=wayland

#THIS MUST BE AT THE END OF THE FILE FOR SDKMAN TO WORK!!!
export SDKMAN_DIR="$HOME/.sdkman"
[[ -s "$HOME/.sdkman/bin/sdkman-init.sh" ]] && source "$HOME/.sdkman/bin/sdkman-init.sh"
