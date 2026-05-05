(async () => {
  const features = window.DP_FEATURES;

  const ids = [];
  for (const f of features) {
    ids.push(f.id);
    if (f.target?.id) ids.push(f.target.id);
  }
  const settings = await chrome.storage.sync.get(ids);

  const groups = {
    main: document.getElementById('features-main')
  };

  for (const feature of features) {
    const target = groups[feature.group] ?? groups.main;
    const enabled = settings[feature.id] ?? feature.default;

    const li = document.createElement('li');
    li.className = 'feature';

    const switchLabel = document.createElement('label');
    switchLabel.className = 'switch';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = enabled;
    checkbox.dataset.id = feature.id;

    const slider = document.createElement('span');
    slider.className = 'slider';

    switchLabel.append(checkbox, slider);

    const text = document.createElement('div');
    text.className = 'feature-text';

    const labelText = document.createElement('div');
    labelText.className = 'feature-label';
    labelText.textContent = feature.label;
    text.append(labelText);

    if (feature.description) {
      const desc = document.createElement('div');
      desc.className = 'feature-description';
      desc.textContent = feature.description;
      text.append(desc);
    }

    if (feature.target) {
      const settingBlock = document.createElement('div');
      settingBlock.className = 'feature-setting';

      const settingInput = document.createElement('input');
      settingInput.type = 'text';
      settingInput.className = 'feature-setting-input';
      settingInput.placeholder = feature.target.placeholder ?? '';
      settingInput.value = settings[feature.target.id] ?? feature.target.default ?? '';
      settingInput.spellcheck = false;
      settingInput.autocomplete = 'off';

      settingBlock.append(settingInput);

      if (feature.target.help) {
        const help = document.createElement('div');
        help.className = 'feature-setting-help';
        help.textContent = feature.target.help;
        settingBlock.append(help);
      }

      text.append(settingBlock);

      let saveTimer;
      settingInput.addEventListener('input', () => {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
          chrome.storage.sync.set({ [feature.target.id]: settingInput.value });
        }, 250);
      });
    }

    li.append(switchLabel, text);
    target.append(li);

    checkbox.addEventListener('change', () => {
      chrome.storage.sync.set({ [feature.id]: checkbox.checked });
    });
  }
})();
