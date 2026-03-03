import * as PIXI from 'pixi.js';
import 'pixi-spine';

const { Spine, SpineSprite } = PIXI.spine;
const { RegionAttachment, MeshAttachment, ClippingAttachment } = PIXI.spine.core;

export default class SpineElement extends Spine {
  constructor(spineData) {
    try {
      super(spineData);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(`Spine element cannot be created, name '${spineData?.name}'. Error ${err}`);
      throw err;
    }
  }

  createChildren() {
    this.slotContainers = [];
    this.tempClipContainers = [];

    this.removeChildren();

    const { skeleton } = this;
    // eslint-disable-next-line no-plusplus
    for (let i = 0, n = skeleton.slots.length; i < n; i++) {
      const slot = skeleton.slots[i];
      const attachment = slot.getAttachment();
      const slotContainer = this.newContainer();
      // eslint-disable-next-line no-multi-assign
      slotContainer.name = slot.data.name;
      this.slotContainers.push(slotContainer);
      this.addChild(slotContainer);
      this.tempClipContainers.push(null);

      if (attachment instanceof RegionAttachment) {
        // eslint-disable-next-line no-continue
        if (!attachment.region) continue;
        const spriteName = attachment.region.name;
        const sprite = this.createSprite(slot, attachment, spriteName);
        slot.currentSprite = sprite;
        slot.currentSpriteName = spriteName;
        slotContainer.addChild(sprite);
      } else if (attachment instanceof MeshAttachment) {
        const mesh = this.createMesh(slot, attachment);
        slot.currentMesh = mesh;
        slot.currentMeshName = attachment.name;
        slotContainer.addChild(mesh);
      } else if (attachment instanceof ClippingAttachment) {
        this.createGraphics(slot, attachment);
        slotContainer.addChild(slot.clippingContainer);
        slotContainer.addChild(slot.currentGraphics);
      }
    }
  }

  createSprite(slot, attachment, defName) {
    const origin = super.createSprite(slot, attachment, defName);
    origin.name = attachment.name;
    return origin;
  }

  createGraphics(slot, clip) {
    const origin = super.createGraphics(slot, clip);
    origin.name = clip.name;
    return origin;
  }
}

export { SpineSprite };
