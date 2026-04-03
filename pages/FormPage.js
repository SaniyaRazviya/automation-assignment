class FormPage {
  constructor(page) {
    this.page = page;

    this.formFrame = this.page.frameLocator('iframe').first();

    this.createBtn = page.getByRole('button', { name: 'Create', exact: true });

    this.formOption = page.getByRole('button', { name: /Form/i });

    this.formNameInput = page.locator('input[name="name"]');
    this.createAndEditButton = page.locator('button:has-text("Create & edit")');

    this.formCanvas = this.formFrame.locator('.formcanvas-container').first();

    this.textboxComponent = this.formFrame.getByRole('button', { name: ' Text Box' });
    this.uploadComponent = this.formFrame.getByRole('button', { name: ' Select File' });

    this.propertiesTab = this.formFrame.getByRole('tab', { name: 'Properties' });
    this.saveButton = this.formFrame.getByRole('button', { name: 'Save' });

    this.elementLabel = this.formFrame.getByLabel('Element label');

    this.droppedElements = this.formFrame.locator('li.formcanvas-col');
    this.droppedTextbox = this.formFrame.locator('li.formcanvas-col').first();
    this.droppedFileComponent = this.formFrame.locator('li.formcanvas-col').nth(1);

    this.textboxPropertiesHeader = this.formFrame.getByText('Properties - Text Box').first();
    this.filePropertiesHeader = this.formFrame.getByText('Properties - Select File').first();

    this.fileInput = this.formFrame.locator('input[type="file"]');

    this.uploadStatusArea = this.formFrame.locator('.preview-file_upload, .file-upload-content');
  }

  async clickElement(locator) {
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.click({ force: true, timeout: 5000 }).catch(() => {
      return locator.press('Enter');
    });
  }

  async fillInput(locator, text) {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(text);
  }

  async doubleClick(locator) {
    await locator.waitFor({ state: 'visible' });
    await locator.dblclick();
  }

  async createForm(name) {
    await this.clickElement(this.createBtn.first());
    await this.clickElement(this.formOption);
    await this.fillInput(this.formNameInput, name);
    await this.page.click('button:has-text("Create & edit")');
    await this.propertiesTab.waitFor({ state: 'visible', timeout: 60000 });
  }

  async dragAndDropElements() {
    await this.formCanvas.waitFor({ state: 'visible', timeout: 30000 });
    
    const canvasBox = await this.formCanvas.boundingBox();
    if (!canvasBox) throw new Error("Canvas bounding box not found");

    const targetX = canvasBox.x + (canvasBox.width / 2);
    const targetY = canvasBox.y + 100;

    const manualDrag = async (source) => {
      await source.scrollIntoViewIfNeeded();
      const sourceBox = await source.boundingBox();
      if (sourceBox) {
        await this.page.mouse.move(sourceBox.x + sourceBox.width / 2, sourceBox.y + sourceBox.height / 2);
        await this.page.mouse.down();
        await this.page.mouse.move(targetX, targetY, { steps: 20 });
        await this.page.mouse.up();
        await this.page.waitForTimeout(1500);
      }
    };

    await manualDrag(this.textboxComponent);
    await manualDrag(this.uploadComponent);
  }

  async configureTextbox(labelText) {
    await this.droppedTextbox.click();
    await this.textboxPropertiesHeader.waitFor({ state: 'visible', timeout: 10000 });
    await this.fillInput(this.elementLabel, labelText);
  }

  async uploadDocument(filePath) {
    await this.droppedFileComponent.click();
    await this.filePropertiesHeader.waitFor({ state: 'visible', timeout: 10000 });

    let uploadSuccess = await this.uploadViaFileChooser(filePath).catch(() => false);
    
    if (uploadSuccess) {
      return;
    }
    try {
      const browseButton = this.formFrame.locator('button, [role="button"]')
        .filter({ hasText: /browse/i }).first();
      
      const browseExists = await browseButton.isVisible({ timeout: 3000 }).catch(() => false);
      
      if (browseExists) {
        await browseButton.click();
      }

      await this.page.waitForTimeout(300);
      
      const fileInput = this.formFrame.locator('input[type="file"]');
      const fileInputExists = await fileInput.isVisible({ timeout: 3000 }).catch(() => false);
      
      if (fileInputExists) {
        await fileInput.setInputFiles(filePath, { timeout: 5000 });
        return;
      }
    } catch (e) {
    }
    try {
      const dropZone = this.formFrame.locator('[class*="drop"], [class*="upload"]').first();
      
      await dropZone.dispatchEvent('dragenter');
      await dropZone.dispatchEvent('dragover');
      
      const dataTransfer = await this.page.evaluate((filePath) => {
        const dt = new DataTransfer();
        return { files: [filePath] };
      }, filePath);
      
      await dropZone.dispatchEvent('drop', { dataTransfer });
    } catch (e) {
    }

    try {
      await this.uploadStatusArea.locator(/Select a file|uploaded|test-upload/i).first()
        .waitFor({ state: 'visible', timeout: 10000 });
    } catch (e) {
    }
  }

  async uploadViaFileChooser(filePath) {
    return new Promise(async (resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('File chooser timeout'));
      }, 15000);

      try {
        this.page.once('filechooser', async (fileChooser) => {
          clearTimeout(timeout);
          try {
            await fileChooser.setFiles(filePath);
            resolve(true);
          } catch (e) {
            reject(e);
          }
        });

        const browseButton = this.formFrame.locator('button, [role="button"], a, div[role="button"]')
          .filter({ hasText: /browse|select|upload|click/i }).first();
        
        const isVisible = await browseButton.isVisible({ timeout: 3000 }).catch(() => false);
        
        if (isVisible) {
          await browseButton.click({ timeout: 5000 });
        } else {
          await this.page.keyboard.press('Tab');
          await this.page.keyboard.press('Enter');
        }

      } catch (e) {
        clearTimeout(timeout);
        reject(e);
      }
    });
  }

  async saveForm() {
    await this.clickElement(this.saveButton);
    await this.saveButton.waitFor({ 
      state: 'visible',
      timeout: 15000 
    });
  }

  async verifyElementsVisible() {
    const textboxVisible = await this.droppedTextbox.isVisible().catch(() => false);
    const fileComponentVisible = await this.droppedFileComponent.isVisible().catch(() => false);
    return textboxVisible && fileComponentVisible;
  }

  async verifyFileUploadStatus() {
    const uploadVisible = await this.uploadStatusArea.isVisible().catch(() => false);
    return uploadVisible;
  }
}

module.exports = { FormPage };
