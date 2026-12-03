# Outils Windows JNM

## JNM File Manager autonome

Télécharger `JNM-File-Manager.exe` et `SHA256.txt` depuis [la version 0.1.0](https://github.com/joselobinho100/Joselobinho100/releases/tag/file-manager-v0.1.0). Cet aperçu Windows x64 inclut Python et Tk. L’exécutable est non signé.

```powershell
Get-FileHash -Algorithm SHA256 .\JNM-File-Manager.exe
Get-Content .\SHA256.txt
```

Une fois les empreintes comparées, ouvrir l’explorateur par double-clic.

## Archive des outils Python 0.1.0

Télécharger `JNM-Tools-Windows.zip` et `SHA256.txt` depuis [GitHub Releases](https://github.com/joselobinho100/Joselobinho100/releases/tag/windows-preview-v0.1.0). L’archive contient les scripts, les tests et la documentation. Python 3.10+ avec Tk est nécessaire pour l’explorateur graphique.

Dans PowerShell, depuis le dossier de téléchargement, comparer l’empreinte au fichier fourni :

```powershell
Get-FileHash -Algorithm SHA256 .\JNM-Tools-Windows.zip
Get-Content .\SHA256.txt
Expand-Archive .\JNM-Tools-Windows.zip -DestinationPath .\JNM-Tools
Set-Location .\JNM-Tools
py -3 lab\file_manager.py
```

| Outil | Commande depuis le dossier extrait |
| --- | --- |
| Diagnostic de volume | `py -3 lab\system_report.py .` |
| Planification de classement | `py -3 lab\agent_plan.py .` |
| Serveur MCP STDIO | `py -3 lab\mcp_bridge.py` |
| Bureau des agents en local | `py -3 lab\local_office.py guide` |
| Tests | `py -3 -m unittest discover -s lab` |

L’archive est une distribution des sources. Le lancement passe par Python.
