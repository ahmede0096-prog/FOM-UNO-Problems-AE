// Lecture 2: Overview of Neuroembryology (K. Poole, Ph.D.)
// Week 1 - Neurology Block
// 20 board-style (USMLE Step 1 / COMLEX Level 1) questions.
// Questions are restricted to concepts that are BOTH explained in the transcript
// AND supported by the lecture slides (intersection rule).
// PDF mapping key: "L2" -> "pdfs/Lecture # 2. K. Poole, Ph.D. (PPT)-1.pdf" (verified).

window.Test_L2 = [
  // ===================== BLOCK 1: FIRST-ORDER HIGH-YIELD (1-10) =====================
  {
    "id": 1,
    "category": "Neuroembryology: Neurulation",
    "questionText": "During the third week of development, a midline axial structure and the mesenchyme flanking it begin to signal to the dorsal ectoderm overlying them. In response, that ectoderm thickens from a thin cuboidal sheet into a columnar epithelium that represents the earliest anlage of the entire nervous system. This thickening begins at the cranial end and progresses toward the tail. Which event best explains the initial formation of the neural plate?",
    "options": [
      {
        "text": "Endoderm of the underlying yolk sac secretes factors that buckle the ectoderm into a groove",
        "explanation": "Incorrect. The yolk sac endoderm gives rise to the epithelial lining of the gut tube and does not induce the neural plate; the neural plate is induced from above-below by axial mesoderm, not by endoderm. This would be the correct answer if the question asked about the embryonic origin of the gastrointestinal mucosal lining."
      },
      {
        "text": "The notochord and paraxial mesenchyme induce the overlying ectoderm to thicken",
        "explanation": "Correct. The notochord (axial mesoderm) together with the paraxial mesenchyme on either side of it secretes inductive signals that cause the overlying ectoderm to thicken into the neural plate. This neuroectoderm is the source of the entire central nervous system. Induction begins rostrally (at the future head) and progresses caudally, which is why the cranial nervous system is the first to differentiate.",
        "isCorrect": true
      },
      {
        "text": "The primitive streak cells differentiate directly into the columnar cells of the neural plate",
        "explanation": "Incorrect. The primitive streak is the site of gastrulation, where cells ingress to form mesoderm and endoderm; it does not transform directly into the neural plate. Note that the primitive streak is still present while neurulation begins, so the two processes overlap. This would be the correct answer if the question asked which structure organizes the ingression of mesoderm during gastrulation."
      },
      {
        "text": "Neural crest cells migrate beneath the surface ectoderm and mechanically tent it upward into a plate",
        "explanation": "Incorrect. Neural crest cells arise later, from the lateral borders of the already-formed neural plate, and they migrate away to peripheral sites rather than inducing the plate itself. This would be the correct answer if the question asked for the origin of the dorsal root ganglia or melanocytes."
      },
      {
        "text": "Bone morphogenic proteins released from the surface ectoderm convert adjacent mesoderm into neural plate",
        "explanation": "Incorrect. Although BMPs participate in dorsoventral patterning of the neural tube, the neural plate forms from ectoderm that is induced by the notochord/paraxial mesoderm, not from mesoderm being converted into neural tissue. This would be the correct answer if the question asked which signal helps specify dorsal (sensory) regions of the neural tube."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "The notochord and paraxial mesoderm induce overlying ectoderm to form the neural plate; neurulation proceeds rostral-to-caudal.",
    "pdfPage": 4,
    "pdfQuote": "notochord and paraxial mesenchyme induces the overlying ectoderm"
  },
  {
    "id": 2,
    "category": "Neuroembryology: Germ Layer Origins",
    "questionText": "A summary of early embryogenesis emphasizes that the brain, the spinal cord, and the migratory neural crest population can all be traced back to a single primary germ layer. Understanding this origin explains why agents that damage this layer early in gestation produce combined neurologic and cutaneous findings. From which germ layer is the entire central nervous system derived?",
    "options": [
      {
        "text": "Endoderm",
        "explanation": "Incorrect. Endoderm forms the epithelial lining of the gut and respiratory tract and associated glands, not the central nervous system. This would be the correct answer if the question asked about the origin of the thyroid follicular epithelium or the lining of the GI tract."
      },
      {
        "text": "Paraxial mesoderm",
        "explanation": "Incorrect. Paraxial mesoderm forms somites that give rise to vertebrae, skeletal muscle, and dermis, and it helps induce the overlying neuroectoderm, but it is not the source of the CNS itself. This would be the correct answer if the question asked about the origin of the vertebral column or axial skeletal muscle."
      },
      {
        "text": "Lateral plate mesoderm",
        "explanation": "Incorrect. Lateral plate mesoderm forms the body wall, serous membranes, and the cardiovascular system, none of which are central nervous tissue. This would be the correct answer if the question asked about the origin of the serous lining of the pleural or peritoneal cavities."
      },
      {
        "text": "Ectoderm",
        "explanation": "Correct. The nervous system develops from ectoderm: the dorsal (neuro)ectoderm thickens into the neural plate, folds into the neural tube (CNS), and its border cells become neural crest (much of the PNS). Because the epidermis also derives from ectoderm, insults at this stage can produce combined neurologic and skin findings. This is the unifying concept stated in the lecture's summary.",
        "isCorrect": true
      },
      {
        "text": "Notochord, which is itself a specialized derivative of axial mesoderm",
        "explanation": "Incorrect. The notochord is the inducer of the neural plate, but it is mesodermal in origin and ultimately persists only as the nucleus pulposus; it does not give rise to the CNS. This would be the correct answer if the question asked which structure secretes sonic hedgehog to pattern the ventral neural tube."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "The nervous system develops from ectoderm; the same germ layer forms the epidermis, linking neural and cutaneous developmental disorders.",
    "pdfPage": 45,
    "pdfQuote": "The nervous system develops from ectoderm"
  },
  {
    "id": 3,
    "category": "Neuroembryology: Neural Tube Differentiation",
    "questionText": "As the neural tube matures, its wall organizes into three concentric zones surrounding the central neural canal. The innermost zone lines the canal, an intermediate zone fills with neuronal cell bodies, and the outermost zone contains relatively few cell bodies but is packed with the axonal processes projecting from those neurons. In the mature spinal cord, what does this outermost (marginal) zone become?",
    "options": [
      {
        "text": "White matter",
        "explanation": "Correct. The marginal layer is the outermost zone of the neural tube and is composed of the axons (processes) of neurons whose cell bodies lie in the mantle layer. As these axons become myelinated, the marginal layer becomes the white matter of the spinal cord. This is why, in the cord, white matter tracts lie peripheral to the centrally located gray matter.",
        "isCorrect": true
      },
      {
        "text": "Gray matter",
        "explanation": "Incorrect. Gray matter derives from the mantle (intermediate) layer, which contains the neuronal cell bodies, not from the marginal layer. This would be the correct answer if the question asked what the mantle layer becomes."
      },
      {
        "text": "Ependymal cells lining the central canal",
        "explanation": "Incorrect. The ependymal lining derives from the innermost ventricular (neuroepithelial) layer immediately surrounding the neural canal, not from the marginal layer. This would be the correct answer if the question asked about the origin of the cells lining the ventricles and central canal."
      },
      {
        "text": "Dorsal root ganglia",
        "explanation": "Incorrect. Dorsal root ganglia arise from neural crest cells located outside the neural tube, not from any of the tube's concentric layers. This would be the correct answer if the question asked for the origin of peripheral sensory neuron cell bodies."
      },
      {
        "text": "The choroid plexus epithelium that secretes cerebrospinal fluid into the ventricles",
        "explanation": "Incorrect. The choroid plexus develops from specialized ependyma plus vascular pia within the ventricles, not from the marginal layer of the cord. This would be the correct answer if the question asked which structure produces cerebrospinal fluid."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Neural tube layers: ventricular -> ependyma; mantle -> gray matter; marginal -> white matter.",
    "pdfPage": 16,
    "pdfQuote": "becomes white matter"
  },
  {
    "id": 4,
    "category": "Neuroembryology: Basal & Alar Plates",
    "questionText": "Within the developing neural tube, a ventral-to-dorsal signaling gradient assigns neuronal fate. Sonic hedgehog secreted ventrally and signals derived from the roof plate dorsally establish two longitudinal columns separated by a shallow groove in the wall of the central canal. Neurons that arise in the column located ventral to this groove will predominantly become which functional class?",
    "options": [
      {
        "text": "Somatic sensory relay neurons that populate the dorsal horn",
        "explanation": "Incorrect. Sensory relay neurons derive from the alar plate, which lies dorsal to the sulcus limitans, not ventral to it. This would be the correct answer if the question asked what the alar plate becomes."
      },
      {
        "text": "Ependymal cells lining the central canal",
        "explanation": "Incorrect. Ependymal cells come from the ventricular layer surrounding the canal, not from the basal plate's mantle neurons. This would be the correct answer if the question asked about the origin of the central canal lining."
      },
      {
        "text": "Motor neurons of the ventral horn",
        "explanation": "Correct. The column ventral to the sulcus limitans is the basal plate. Driven by sonic hedgehog from the notochord/floor plate, the basal plate gives rise to motor neurons that form the ventral horn of the spinal cord. The sulcus limitans is the landmark separating the ventral (motor) basal plate from the dorsal (sensory) alar plate.",
        "isCorrect": true
      },
      {
        "text": "Dorsal root ganglion pseudounipolar sensory neurons",
        "explanation": "Incorrect. Dorsal root ganglion neurons arise from neural crest, outside the neural tube, and are not derivatives of the basal plate. This would be the correct answer if the question asked which neurons develop from neural crest cells lying lateral to the cord."
      },
      {
        "text": "Neural crest-derived postganglionic autonomic neurons of peripheral ganglia",
        "explanation": "Incorrect. Postganglionic autonomic neurons are neural crest derivatives that reside in peripheral ganglia, not basal plate derivatives within the cord. This would be the correct answer if the question asked for a neural crest derivative in the peripheral autonomic system."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Basal plate (ventral, SHH-driven) = motor; alar plate (dorsal) = sensory; the sulcus limitans divides them.",
    "pdfPage": 17,
    "pdfQuote": "SHH secreted by the notochord induces neurons"
  },
  {
    "id": 5,
    "category": "Neuroembryology: Neural Crest Derivatives",
    "questionText": "A histologic section through a dorsal root ganglion demonstrates clusters of pseudounipolar sensory neuron cell bodies sitting outside the spinal cord. The lecturer stresses that, unlike the motor neurons of the ventral horn, these sensory cell bodies do not originate from the neural tube. What is the embryologic origin of these dorsal root ganglion neurons?",
    "options": [
      {
        "text": "Basal plate of the neural tube",
        "explanation": "Incorrect. The basal plate gives rise to motor neurons located inside the CNS, not to peripheral sensory cell bodies. This would be the correct answer if the question asked about the origin of ventral horn motor neurons."
      },
      {
        "text": "Alar plate of the neural tube",
        "explanation": "Incorrect. The alar plate forms sensory relay/association neurons within the cord (the dorsal horn), and it is where DRG axons synapse, but the DRG cell bodies themselves are not alar plate derivatives. This would be the correct answer if the question asked where the central processes of DRG neurons terminate."
      },
      {
        "text": "Mantle layer of the ventral neural tube",
        "explanation": "Incorrect. The ventral mantle layer becomes ventral horn gray matter (motor), located inside the CNS, not the peripheral sensory ganglia. This would be the correct answer if the question asked what becomes the motor gray matter of the cord."
      },
      {
        "text": "Floor plate ependymal cells surrounding the central canal",
        "explanation": "Incorrect. Floor plate/ependymal cells line the canal and help pattern the tube; they do not generate peripheral sensory neurons. This would be the correct answer if the question asked which cells line the central canal."
      },
      {
        "text": "Neural crest cells",
        "explanation": "Correct. Sensory cell bodies in the dorsal root ganglia develop from neural crest cells and lie OUTSIDE the central nervous system. Their central axons grow into the alar plate to synapse, while motor neurons (inside the CNS) develop from the neural tube. This crest origin is also why so much of the peripheral nervous system shares a developmental lineage.",
        "isCorrect": true
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Peripheral sensory (DRG) cell bodies are neural crest-derived and sit OUTSIDE the CNS; motor neurons arise from the neural tube INSIDE the CNS.",
    "pdfPage": 19,
    "pdfQuote": "Sensory cell bodies are found in the dorsal root ganglia"
  },
  {
    "id": 6,
    "category": "Neuroembryology: Neural Crest Derivatives",
    "questionText": "An investigator fluorescently labels cells as they delaminate from the dorsal margin of the neural tube and tracks them as they migrate widely throughout the embryo. Months later, the investigator wants to identify an adult structure that should retain this label. Which of the following adult structures is expected to contain progeny of this migrating cell population?",
    "options": [
      {
        "text": "Anterior horn (lower motor) neurons of the spinal cord",
        "explanation": "Incorrect. Anterior horn motor neurons derive from the basal plate of the neural tube, not from the migrating neural crest. This would be the correct answer if the question asked for a neural tube (basal plate) derivative."
      },
      {
        "text": "Schwann cells of peripheral nerves",
        "explanation": "Correct. Schwann cells are a classic neural crest derivative. Neural crest cells delaminate from the dorsal neural tube and migrate to form much of the PNS, including Schwann cells, dorsal root ganglia, postganglionic autonomic neurons, and the pia-arachnoid, as well as melanocytes, parts of the facial skeleton, odontoblasts, and the aorticopulmonary septum. A fluorescent crest label would therefore appear in peripheral Schwann cells.",
        "isCorrect": true
      },
      {
        "text": "Ependymal cells lining the cerebral ventricles",
        "explanation": "Incorrect. Ependymal cells arise from the neuroepithelial (ventricular) layer of the neural tube, not from neural crest. This would be the correct answer if the question asked for a derivative of the ventricular layer."
      },
      {
        "text": "Oligodendrocytes that myelinate central nervous system axons",
        "explanation": "Incorrect. Oligodendrocytes are central glia derived from the neuroectoderm of the neural tube; only the peripheral myelinating cells (Schwann cells) are crest-derived. This would be the correct answer if the question asked which CNS cell produces central myelin."
      },
      {
        "text": "The simple columnar epithelium lining the absorptive surface of the small intestine",
        "explanation": "Incorrect. The intestinal lining is an endodermal derivative and is unrelated to the neural crest. This would be the correct answer if the question asked about the germ-layer origin of the gut mucosa."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Neural crest derivatives: DRG, postganglionic autonomics, Schwann cells, pia-arachnoid, melanocytes, adrenal medulla, aorticopulmonary septum, facial bones, odontoblasts.",
    "pdfPage": 15,
    "pdfQuote": "Aorticopulmonary septum and parts"
  },
  {
    "id": 7,
    "category": "Neuroembryology: Brain Vesicles",
    "questionText": "On a diagram of the developing brain, the most rostral of the three primary vesicles (the prosencephalon, or forebrain) is shown dividing into two secondary vesicles. One of these secondary vesicles surrounds the cavity that becomes the third ventricle and gives rise to several deep diencephalic structures, including an outgrowth that forms the optic nerve and retina. Which of the following is a derivative of this diencephalic vesicle?",
    "options": [
      {
        "text": "Cerebral cortex of the frontal lobe",
        "explanation": "Incorrect. The cerebral cortex and hemispheres derive from the telencephalon, the other secondary vesicle of the forebrain, not from the diencephalon. This would be the correct answer if the question asked which structures arise from the telencephalon along with the lateral ventricles."
      },
      {
        "text": "Pons",
        "explanation": "Incorrect. The pons derives from the metencephalon, a hindbrain secondary vesicle, not from the diencephalon. This would be the correct answer if the question asked which structure forms with the cerebellum from the metencephalon."
      },
      {
        "text": "Medulla oblongata",
        "explanation": "Incorrect. The medulla derives from the myelencephalon (hindbrain), not the diencephalon. This would be the correct answer if the question asked which vesicle surrounds the caudal part of the fourth ventricle and houses cranial nerves IX-XII."
      },
      {
        "text": "Thalamus and hypothalamus",
        "explanation": "Correct. The diencephalon gives rise to the thalamus and hypothalamus, as well as the optic nerve/retina (an outgrowth of the diencephalon), and its cavity becomes the third ventricle. The forebrain (prosencephalon) splits into the telencephalon (cerebral hemispheres, lateral ventricles) and the diencephalon, so the deep thalamic structures share the third-ventricle lineage.",
        "isCorrect": true
      },
      {
        "text": "The cerebellar hemispheres and the midline cerebellar vermis",
        "explanation": "Incorrect. The cerebellum derives from the metencephalon (specifically, the vermis from the rhombic lip), not from the diencephalon. This would be the correct answer if the question asked which hindbrain derivative coordinates movement and arises from the rhombic lip."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Forebrain (prosencephalon) -> telencephalon (hemispheres, lateral ventricles) + diencephalon (thalamus, hypothalamus, retina/optic nerve, 3rd ventricle).",
    "pdfPage": 22,
    "pdfQuote": "Three primary vesicles"
  },
  {
    "id": 8,
    "category": "Neuroembryology: Brain Vesicles",
    "questionText": "While reviewing the secondary brain vesicles, the lecturer insists that two adult structures must always be mentally linked because they develop from the same level of the hindbrain and share the region surrounding the fourth ventricle. The more rostral hindbrain secondary vesicle gives rise to which pair of adult structures?",
    "options": [
      {
        "text": "Pons and cerebellum",
        "explanation": "Correct. The metencephalon is the rostral subdivision of the hindbrain (rhombencephalon) and gives rise to the pons and the cerebellum; their shared cavity contributes to the fourth ventricle. The lecturer emphasizes always associating pons and cerebellum because they form from the same metencephalic level.",
        "isCorrect": true
      },
      {
        "text": "Medulla and spinal cord",
        "explanation": "Incorrect. The medulla arises from the myelencephalon (the caudal hindbrain), and the spinal cord arises from the caudal neural tube; neither comes from the metencephalon. This would be the correct answer if the question asked which structures form the caudal-most brainstem and its continuation."
      },
      {
        "text": "Midbrain and thalamus",
        "explanation": "Incorrect. The midbrain derives from the mesencephalon and the thalamus from the diencephalon; these are different vesicles and are not paired metencephalic derivatives. This would be the correct answer if the question were pairing a midbrain derivative with a forebrain derivative, which is not how the vesicles partition."
      },
      {
        "text": "Thalamus and hypothalamus",
        "explanation": "Incorrect. The thalamus and hypothalamus are both diencephalic (forebrain) derivatives, not metencephalic. This would be the correct answer if the question asked which structures arise from the diencephalon."
      },
      {
        "text": "Lateral ventricles and the paired cerebral hemispheres of the telencephalon",
        "explanation": "Incorrect. The lateral ventricles and cerebral hemispheres derive from the telencephalon (forebrain), not the metencephalon. This would be the correct answer if the question asked what the telencephalon becomes."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Hindbrain (rhombencephalon): metencephalon -> pons + cerebellum; myelencephalon -> medulla; both contribute to the 4th ventricle.",
    "pdfPage": 31,
    "pdfQuote": "Yellow arrow indicates rhombic lip"
  },
  {
    "id": 9,
    "category": "Neuroembryology: Cortical Development",
    "questionText": "A student is asked to explain why the gray matter of the spinal cord lies centrally (an internal 'H' surrounded by white matter), whereas the gray matter of the cerebrum and cerebellum lies superficially as a cortex covering the white matter. The lecturer attributes this difference to the behavior of immature neurons during brain development. Which process best accounts for the externally located gray matter of the cerebrum and cerebellum?",
    "options": [
      {
        "text": "White matter tracts at the surface of the brain selectively degenerate, exposing deeper gray matter",
        "explanation": "Incorrect. Cortical gray matter is actively built at the surface by migrating neurons; it is not revealed by degeneration of overlying white matter. This would be the correct answer if cortical lamination resulted from programmed loss of superficial tracts, which it does not."
      },
      {
        "text": "The marginal layer of the brain is transformed into gray matter under the influence of choroid plexus signals",
        "explanation": "Incorrect. The marginal layer becomes white matter, and the choroid plexus produces CSF rather than converting tissue layers into gray matter. This would be the correct answer if the question asked what the marginal layer becomes (white matter) in the spinal cord."
      },
      {
        "text": "Neuroblasts migrate outward to form superficial layers (cortex)",
        "explanation": "Correct. In the cerebrum and cerebellum, neuroblasts migrate outward (away from the ventricular zone) and settle in superficial layers, building the cortex. This is why gray matter ends up external to the white matter tracts in the brain, in contrast to the spinal cord, where the layers stay put and gray matter remains central. This migration also drives the growth of the cerebrum and cerebellum.",
        "isCorrect": true
      },
      {
        "text": "Ependymal cells detach from the central canal, migrate peripherally, and redifferentiate into cortical neurons",
        "explanation": "Incorrect. Ependymal cells remain lining the ventricular system; the cells that migrate outward to form cortex are neuroblasts, not redifferentiated ependyma. This would be the correct answer if the question asked which cells line the ventricles and central canal."
      },
      {
        "text": "The mantle layer of the brain remains permanently adjacent to the neural canal, just as it does in the cord",
        "explanation": "Incorrect. This describes the spinal cord pattern (gray matter staying central), which is precisely the opposite of what happens in the cerebrum and cerebellum. This would be the correct answer if the question asked why the spinal cord keeps its gray matter centrally located."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "In the cerebrum/cerebellum, neuroblasts migrate outward, so gray matter is superficial (cortex); in the spinal cord, gray matter stays central.",
    "pdfPage": 34,
    "pdfQuote": "neuroblasts migrate outward, creating layers"
  },
  {
    "id": 10,
    "category": "Neuroembryology: Spinal Cord Development",
    "questionText": "In an early embryo, the spinal cord extends the full length of the vertebral canal, and each spinal nerve exits at roughly its own segmental level. Because the vertebral column and surrounding somites elongate faster than the neural tissue, while the cord stays firmly anchored at its cranial (brain) end, the caudal tip of the cord appears to ascend relative to the vertebrae over time. In a healthy adult, the conus medullaris typically terminates at approximately which level?",
    "options": [
      {
        "text": "S1",
        "explanation": "Incorrect. S1 is approximately where the conus lies at about 24 weeks of development, not in the adult; the cord ascends further before and after birth. This would be the correct answer if the question asked about the conus level in a mid-second-trimester fetus."
      },
      {
        "text": "L3",
        "explanation": "Incorrect. L3 is approximately the conus level at the time of birth, not in the adult; it continues to ascend slightly thereafter. This would be the correct answer if the question asked where the conus lies in a neonate."
      },
      {
        "text": "L4-L5",
        "explanation": "Incorrect. L4-L5 is the safe interspace for lumbar puncture precisely because it is below the adult conus; the conus itself does not extend that far in a healthy adult. This would be the correct answer if the question asked where to insert a needle to safely avoid the cord."
      },
      {
        "text": "T12",
        "explanation": "Incorrect. T12 is higher than the typical adult conus; the cord does not ascend that far. This would be the correct answer if the conus were located one to two vertebral levels above its true adult position."
      },
      {
        "text": "L1-L2",
        "explanation": "Correct. In the adult, the conus medullaris ends at approximately the L1-L2 level. The apparent ascent occurs because the vertebral column grows faster than the cord while the cord remains tethered cranially; the lengthening lumbosacral nerve roots that trail below the conus form the cauda equina. (Conus position: ~S1 at 24 weeks -> ~L3 at birth -> L1-L2 in the adult.)",
        "isCorrect": true
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Conus medullaris 'ascent': ~S1 (24 wk) -> ~L3 (birth) -> L1-L2 (adult); trailing roots form the cauda equina.",
    "pdfPage": 20,
    "pdfQuote": "Vertebrae (and surrounding somites) grow faster than the spinal cord"
  },

  // ===================== BLOCK 2: 2nd-3rd ORDER APPLICATION (11-20) =====================
  {
    "id": 11,
    "category": "Neuroembryology: Congenital Defects",
    "questionText": "A term male newborn appears well and is feeding normally. On routine examination, the pediatrician notes a small midline tuft of dark hair over the lower lumbar spine; there is no overlying sac, fluid collection, or skin defect. Lower-extremity tone, deep tendon reflexes, and sensation are normal, and the infant voids and passes meconium without difficulty. Imaging later obtained for an unrelated reason shows an incidental bony defect of the posterior arch of L5. Which of the following best describes the underlying embryologic defect?",
    "options": [
      {
        "text": "Failure of the vertebral (neural) arch to fuse over an otherwise normally closed neural tube",
        "explanation": "Correct. This is spina bifida occulta, the mildest failure related to the caudal region: the vertebral arch fails to fuse, but the neural tube closed normally and the cord and meninges remain in place. The skin is intact (sometimes marked only by a hair tuft or dimple), there are typically no neurologic deficits, and it is frequently found incidentally on imaging, exactly as described here.",
        "isCorrect": true
      },
      {
        "text": "Herniation of meninges through a vertebral defect, forming a CSF-filled sac",
        "explanation": "Incorrect. That describes a meningocele, which presents as a visible cystic protrusion; this infant has intact skin with no sac. This would be the correct answer if the exam had shown a fluctuant midline cyst containing meninges and CSF but no neural tissue."
      },
      {
        "text": "Herniation of meninges together with spinal cord and nerve roots through a vertebral defect",
        "explanation": "Incorrect. That describes a myelomeningocele, which produces a sac containing neural elements and typically causes lower-extremity and bladder deficits; this infant is neurologically normal with no sac. This would be the correct answer if the newborn had a sac containing neural tissue plus flaccid paralysis below the lesion."
      },
      {
        "text": "Failure of the entire caudal neural tube to close, leaving neural tissue exposed on the surface",
        "explanation": "Incorrect. That describes myeloschisis, the most severe form, with an open, exposed cord and major neurologic deficits; this infant has closed skin and a normal exam. This would be the correct answer if raw neural tissue were lying open on the back."
      },
      {
        "text": "Failure of the rostral neuropore to close, with absence of the overlying calvaria and forebrain",
        "explanation": "Incorrect. That describes anencephaly, a cranial defect incompatible with life, not a benign lumbar finding. This would be the correct answer if the defect involved the skull and brain rather than the lumbar vertebral arch."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Spina bifida occulta: failed vertebral arch fusion over a closed cord; skin intact (hair tuft/dimple), usually asymptomatic, found incidentally.",
    "pdfPage": 10,
    "pdfQuote": "Spina bifida occulta--often found incidentally"
  },
  {
    "id": 12,
    "category": "Neuroembryology: Congenital Defects",
    "questionText": "A neonate is delivered after a prenatal ultrasound raised concern for a spinal abnormality. At birth there is a large, fluid-filled midline sac over the lumbosacral region, and on close inspection neural elements are visible within the translucent sac. The infant has flaccid paralysis of both lower extremities, absent ankle reflexes, a patulous anus with no anal wink, and a distended bladder requiring catheterization. Which of the following best characterizes this lesion?",
    "options": [
      {
        "text": "Meningocele, in which only the meninges herniate while the cord remains correctly positioned and function is preserved",
        "explanation": "Incorrect. A meningocele contains meninges and CSF but no neural tissue and generally spares neurologic function; this sac clearly contains neural elements and the infant has dense deficits. This would be the correct answer if the sac were filled only with meninges/CSF and the neurologic exam were normal."
      },
      {
        "text": "Spina bifida occulta, a closed defect typically discovered incidentally",
        "explanation": "Incorrect. Spina bifida occulta has intact skin, no sac, and no deficits; it cannot explain an open sac containing cord with flaccid paralysis. This would be the correct answer if the only finding were an incidental bony arch defect with a hair tuft."
      },
      {
        "text": "Cranial meningocele herniating through a defect in the occipital bone",
        "explanation": "Incorrect. A cranial meningocele is a defect of the skull from failed rostral neuropore closure, not a lumbosacral lesion with leg paralysis. This would be the correct answer if the sac protruded from the occipital region of the skull rather than the lumbosacral spine."
      },
      {
        "text": "Myelomeningocele, in which the spinal cord and nerve roots herniate into the sac",
        "explanation": "Correct. A myelomeningocele (meningomyelocele) is a failure of caudal neuropore closure in which the meninges AND the spinal cord/nerve roots protrude into the sac. Because functional neural tissue is displaced and stretched within the sac, there are neurologic deficits below the lesion (here, flaccid paraplegia, areflexia, and neurogenic bowel/bladder). The severity correlates with how high the lesion sits on the cord.",
        "isCorrect": true
      },
      {
        "text": "Holoprosencephaly resulting from failure of the forebrain to divide along the midline",
        "explanation": "Incorrect. Holoprosencephaly is a forebrain malformation with midline facial and cerebral anomalies, not a lumbosacral neural tube sac. This would be the correct answer if the infant had midline facial defects and a single fused forebrain ventricle."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Myelomeningocele: neural tissue WITHIN the sac -> deficits below the lesion; presence of cord/roots distinguishes it from a meningocele.",
    "pdfPage": 10,
    "pdfQuote": "Meningomyelocele"
  },
  {
    "id": 13,
    "category": "Neuroembryology: Congenital Defects",
    "questionText": "A second-trimester prenatal ultrasound demonstrates absence of the cranial vault and cerebral hemispheres above the level of the orbits, giving the fetal face a characteristic appearance; the pregnancy is also complicated by polyhydramnios. The infant is delivered and demonstrates only brainstem-mediated reflexes with no cortical function and is not expected to survive. This malformation is the cranial counterpart of myeloschisis. Which embryologic event is most directly responsible?",
    "options": [
      {
        "text": "Failure of the caudal neuropore to close",
        "explanation": "Incorrect. Failure of the caudal neuropore produces lumbosacral lesions (the spina bifida spectrum), not absence of the cranium and forebrain. This would be the correct answer if the defect were located over the lower spine rather than the skull."
      },
      {
        "text": "Failure of the rostral (anterior) neuropore to close",
        "explanation": "Correct. Anencephaly (meroencephaly) results from failure of the rostral neuropore to close. Without closure, the forebrain and the overlying calvaria fail to develop, leaving exposed, malformed neural tissue at the cranial end; this is the cranial equivalent of myeloschisis. The condition is incompatible with prolonged survival because there is insufficient brain. Polyhydramnios reflects impaired fetal swallowing.",
        "isCorrect": true
      },
      {
        "text": "Failure of the prosencephalon to cleave into paired hemispheres along the midline",
        "explanation": "Incorrect. That mechanism produces holoprosencephaly, in which a forebrain is present but undivided with midline facial defects, rather than near-total absence of the cranium and brain. This would be the correct answer if a single fused forebrain ventricle and cyclopia were seen with a formed skull."
      },
      {
        "text": "Agenesis of the cerebellar vermis caused by failure of the rhombic lip to grow",
        "explanation": "Incorrect. That describes Dandy-Walker malformation, a posterior fossa anomaly with a cystic fourth ventricle, not absence of the calvaria and forebrain. This would be the correct answer if imaging showed a missing vermis with a cystic posterior fossa."
      },
      {
        "text": "Obstruction of cerebrospinal fluid flow at the cerebral aqueduct with secondary ventricular dilation",
        "explanation": "Incorrect. That describes non-communicating hydrocephalus, which enlarges the head rather than ablating the cranium and forebrain. This would be the correct answer if the infant had a markedly enlarged head with dilated ventricles and bulging fontanelles."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Anencephaly = failed rostral neuropore closure -> absent forebrain and calvaria; the cranial equivalent of myeloschisis, incompatible with life.",
    "pdfPage": 12,
    "pdfQuote": "result in anencephaly (also called meroencephaly)"
  },
  {
    "id": 14,
    "category": "Neuroembryology: Congenital Defects",
    "questionText": "A newborn has a midline, skin-covered, soft mass protruding from the back of the head. The mass fluctuates with crying, transilluminates partially, and imaging reveals a defect in the occipital bone through which meninges and a portion of brain tissue have herniated outside the cranial cavity. Vital signs are stable. Which of the following best characterizes this defect?",
    "options": [
      {
        "text": "Spina bifida occulta of the cervical spine",
        "explanation": "Incorrect. Spina bifida occulta is a closed vertebral arch defect of the spine with intact skin and no herniated contents, not a cranial mass with herniated brain. This would be the correct answer if the finding were an incidental posterior vertebral arch defect marked only by a skin dimple."
      },
      {
        "text": "Cervical myeloschisis with exposed neural tissue",
        "explanation": "Incorrect. Myeloschisis is an open spinal lesion with raw, exposed cord, not a skin-covered occipital sac. This would be the correct answer if the cervical cord lay open on the surface without skin coverage."
      },
      {
        "text": "Dandy-Walker malformation of the posterior fossa",
        "explanation": "Incorrect. Dandy-Walker is an internal posterior fossa anomaly (vermian agenesis with a cystic fourth ventricle), not an external herniation of brain through the skull. This would be the correct answer if imaging showed an absent cerebellar vermis with a cystic fourth ventricle rather than an external sac."
      },
      {
        "text": "Non-communicating hydrocephalus due to congenital stenosis of the cerebral aqueduct",
        "explanation": "Incorrect. Aqueductal stenosis causes internal ventricular dilation and a diffusely enlarged head, not a focal occipital sac containing herniated brain. This would be the correct answer if the head were globally enlarged with dilated ventricles and bulging fontanelles."
      },
      {
        "text": "Occipital encephalocele with herniation of brain tissue through a skull defect",
        "explanation": "Correct. Failure of the rostral neuropore region leaves a defect in the skull (cranium bifidum) through which cranial contents herniate, most commonly in the occipital region. When brain tissue herniates into the sac (not just meninges), it is a meningoencephalocele, i.e., a true encephalocele. If only meninges and CSF herniated, it would instead be a cranial meningocele.",
        "isCorrect": true
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Encephalocele (cranium bifidum): herniation of cranial contents through a skull defect, most commonly occipital; brain in the sac = meningoencephalocele.",
    "pdfPage": 11,
    "pdfQuote": "herniation of cranial contents"
  },
  {
    "id": 15,
    "category": "Neuroembryology: Congenital Defects",
    "questionText": "A neonate is born with striking midline facial anomalies, including closely spaced orbits with a single central eye-like structure, a tubular proboscis-like nose with a single nostril, and a midline cleft lip. Brain MRI shows a single fused forebrain with a common ventricle, absence of the interhemispheric fissure anteriorly, and an absent corpus callosum. The infant has seizures. Which embryologic failure best explains these findings?",
    "options": [
      {
        "text": "Failure of the caudal neuropore to close",
        "explanation": "Incorrect. Caudal neuropore failure causes the spina bifida spectrum over the lower spine, not a fused forebrain with midline facial defects. This would be the correct answer if the infant had a lumbosacral neural tube lesion."
      },
      {
        "text": "Failure of the rhombic lip to form the cerebellar vermis",
        "explanation": "Incorrect. That mechanism causes Dandy-Walker malformation (posterior fossa cyst, ataxia), not a single fused forebrain and midline facial anomalies. This would be the correct answer if imaging showed an absent vermis with a cystic fourth ventricle."
      },
      {
        "text": "Failure of the prosencephalon to divide into paired hemispheres along the midline",
        "explanation": "Correct. This is holoprosencephaly: complete or partial failure of the prosencephalon (forebrain) to cleave along the midline. The result is impaired lateralization, with a single fused ventricle, fused/absent interhemispheric fissure, and absent corpus callosum. Because the forebrain patterns the midface, the same insult produces midline facial defects such as cyclopia, a proboscis-like single-nostril nose, and cleft lip/palate. Milder cases have seizures, motor impairment, hydrocephalus, and hormone dysregulation.",
        "isCorrect": true
      },
      {
        "text": "Reduced neurogenesis causing a globally small brain with simplified gyri and a small calvaria",
        "explanation": "Incorrect. That describes microcephaly, in which the brain is small but normally divided into two hemispheres; it does not produce a single fused forebrain or cyclopia. This would be the correct answer if the head circumference were markedly reduced with a structurally divided but undersized brain."
      },
      {
        "text": "Obstruction of the interventricular foramen causing dilation of a single lateral ventricle",
        "explanation": "Incorrect. A focal foraminal obstruction causes ventricular dilation (hydrocephalus) but not failure of midline forebrain cleavage or the associated facial anomalies. This would be the correct answer if the only abnormality were an obstructed, enlarged ventricle with a normally divided forebrain."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Holoprosencephaly: forebrain fails to divide -> single ventricle, absent corpus callosum, and midline facial defects (cyclopia) because the forebrain patterns the midface.",
    "pdfPage": 27,
    "pdfQuote": "failure of the prosencephalon"
  },
  {
    "id": 16,
    "category": "Neuroembryology: Congenital Defects",
    "questionText": "A 14-month-old presents with delayed gross-motor milestones; the child cannot sit unsupported and has a wide-based, unsteady posture when held upright, with marked truncal instability. Brain MRI demonstrates a large posterior fossa cyst that communicates with an enlarged fourth ventricle, along with absence of the cerebellar vermis; there is mild ventriculomegaly. Which embryologic event best explains these findings?",
    "options": [
      {
        "text": "Failure of the rhombic lip to grow and form the cerebellar vermis",
        "explanation": "Correct. This is Dandy-Walker malformation: agenesis or hypoplasia of the cerebellar vermis (which arises from the rhombic lip of the metencephalon), with cystic dilation of the fourth ventricle. Loss of the vermis produces the hallmark ataxia, truncal instability, and unsteady gait. Because the malformed posterior fossa impairs CSF egress, it is often associated with non-communicating hydrocephalus, explaining the ventriculomegaly.",
        "isCorrect": true
      },
      {
        "text": "Failure of the rostral neuropore to close",
        "explanation": "Incorrect. Rostral neuropore failure causes anencephaly or encephalocele, not an isolated posterior fossa cyst with vermian agenesis. This would be the correct answer if the infant had absence of the calvaria/forebrain or an occipital herniation of cranial contents."
      },
      {
        "text": "Failure of midline cleavage of the prosencephalon",
        "explanation": "Incorrect. That mechanism causes holoprosencephaly (fused forebrain, midline facial defects), not a cystic fourth ventricle with an absent vermis. This would be the correct answer if MRI showed a single fused forebrain ventricle with cyclopia."
      },
      {
        "text": "Reduced neurogenesis leading to a small brain and slowly growing calvarial bones",
        "explanation": "Incorrect. That describes microcephaly, which does not selectively delete the cerebellar vermis or create a cystic fourth ventricle. This would be the correct answer if the dominant finding were a markedly small head with a globally small but structurally complete brain."
      },
      {
        "text": "Premature fusion of the metopic suture restricting frontal brain growth",
        "explanation": "Incorrect. Premature suture fusion (craniosynostosis) distorts skull shape but does not cause vermian agenesis or a cystic fourth ventricle, and it is not part of this lecture's malformation list. This would be the correct answer if the problem were an abnormally shaped skull from early suture closure with a normal cerebellum."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Dandy-Walker: rhombic lip fails -> vermian agenesis + cystic 4th ventricle; hallmark is ataxia/unsteady gait, often with non-communicating hydrocephalus.",
    "pdfPage": 32,
    "pdfQuote": "Agenesis or hypoplasia of cerebellar vermis"
  },
  {
    "id": 17,
    "category": "Neuroembryology: Congenital Defects",
    "questionText": "A 6-week-old infant is brought in for a head that is enlarging too quickly, crossing percentile lines. Examination shows a tense, bulging anterior fontanelle, dilated scalp veins, downward-deviated eyes ('sunsetting'), irritability, and recent vomiting. Neuroimaging reveals markedly dilated lateral and third ventricles with a normal-sized fourth ventricle. Which of the following is the most likely underlying mechanism?",
    "options": [
      {
        "text": "Failure of the caudal neuropore to close",
        "explanation": "Incorrect. Caudal neuropore failure produces spina bifida over the lower spine, not progressive ventricular enlargement of the head. This would be the correct answer if the infant had a lumbosacral neural tube lesion."
      },
      {
        "text": "Overproduction of cerebrospinal fluid by the choroid plexus that nonetheless drains freely into the subarachnoid space",
        "explanation": "Incorrect. If CSF drained freely, the ventricles would not progressively dilate in this obstructive pattern; congenital hydrocephalus is typically a flow problem, not simple overproduction with free drainage. This would be the correct answer if there were a CSF-secreting tumor with an otherwise patent, freely communicating system."
      },
      {
        "text": "Impaired reabsorption of cerebrospinal fluid at the arachnoid granulations with free communication of all ventricles",
        "explanation": "Incorrect. Impaired reabsorption causes communicating hydrocephalus, in which all ventricles (including the fourth) enlarge together; here the fourth ventricle is normal, pointing to an obstruction proximal to it. This would be the correct answer if every ventricle were uniformly dilated due to failed arachnoid granulation absorption."
      },
      {
        "text": "Obstruction of cerebrospinal fluid flow within the ventricular system, commonly at the cerebral aqueduct",
        "explanation": "Correct. Congenital hydrocephalus is typically non-communicating: a blockage somewhere in the ventricular system prevents CSF from flowing onward, most commonly at the cerebral aqueduct (aqueductal stenosis). CSF backs up and dilates the structures upstream (lateral and third ventricles) while the fourth ventricle stays normal, and the rising pressure expands the ventricles, brain, and pliable infant skull, producing macrocephaly, bulging fontanelles and veins, irritability, and vomiting.",
        "isCorrect": true
      },
      {
        "text": "Agenesis of the cerebellar vermis with a cystic posterior fossa",
        "explanation": "Incorrect. That describes Dandy-Walker malformation; although it can be associated with hydrocephalus, the imaging here shows no vermian agenesis or posterior fossa cyst, and the obstruction localizes to the aqueduct. This would be the correct answer if MRI demonstrated an absent vermis with a cystic, enlarged fourth ventricle."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Congenital hydrocephalus is usually non-communicating (commonly aqueductal stenosis): dilated lateral/3rd ventricles, normal 4th, macrocephaly with bulging fontanelles.",
    "pdfPage": 44,
    "pdfQuote": "most commonly in the cerebral aqueduct"
  },
  {
    "id": 18,
    "category": "Neuroembryology: Spinal Cord Development",
    "questionText": "A 6-year-old with a history of surgically repaired lumbar spina bifida in infancy now has progressively worsening gait, a new cavus foot deformity, recent-onset urinary incontinence, and low back pain. Examination shows lower-extremity weakness and hyporeflexia. MRI shows the conus medullaris positioned at L4 with a thickened filum terminale, and the distal cord appears bound to scar tissue from the prior repair. Which mechanism best explains the progressive neurologic decline?",
    "options": [
      {
        "text": "The conus normally terminates at L4 in a 6-year-old, so the imaging represents a normal variant",
        "explanation": "Incorrect. By this age the conus should lie near its adult position (about L1-L2); an L4 conus bound to scar is abnormally low, not a normal variant. This would be the correct answer if the conus were at L1-L2 and the child had no progressive deficits."
      },
      {
        "text": "The cord is anchored caudally and cannot ascend, so it is stretched as the child grows",
        "explanation": "Correct. This is tethered cord syndrome. Normally the cord 'ascends' relative to the spine because the vertebral column grows faster while the cord moves freely; when the distal cord remains attached to surrounding tissue (often in the setting of spina bifida or after repair), it cannot ascend. As the child grows, the anchored cord is placed under traction and stretched, producing progressive motor, sensory, bowel/bladder, and orthopedic deficits.",
        "isCorrect": true
      },
      {
        "text": "Failure of the rostral neuropore to close caused absence of the overlying calvaria",
        "explanation": "Incorrect. That mechanism produces anencephaly at the cranial end and has nothing to do with a low-lying, tethered lumbar cord. This would be the correct answer if the infant had absence of the cranium and forebrain at birth."
      },
      {
        "text": "Obstruction of the cerebral aqueduct produced elevated intracranial pressure and these spinal findings",
        "explanation": "Incorrect. Aqueductal obstruction causes hydrocephalus with signs of raised intracranial pressure, not a progressive lumbar radiculopathy from a tethered conus. This would be the correct answer if the child had an enlarging head with dilated ventricles rather than focal cord tethering."
      },
      {
        "text": "The prosencephalon failed to divide, impairing lateralization of the cerebral hemispheres",
        "explanation": "Incorrect. That describes holoprosencephaly, a forebrain malformation unrelated to a tethered lumbar cord. This would be the correct answer if the child had a single fused forebrain ventricle and midline facial anomalies."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Tethered cord: the distal cord stays anchored (often with spina bifida) and cannot ascend, so growth stretches it -> progressive neuro/urologic/orthopedic deficits.",
    "pdfPage": 20,
    "pdfQuote": "This is tethered cord syndrome"
  },
  {
    "id": 19,
    "category": "Neuroembryology: Clinical Correlation",
    "questionText": "A febrile 3-week-old neonate requires a lumbar puncture as part of a sepsis evaluation. A trainee asks which interspace is safest to minimize the risk of injuring the spinal cord. Recall that the conus medullaris lies more caudally in infants (approximately L3) than in adults (approximately L1-L2). Based on this developmental anatomy, which interspace is the most appropriate target to avoid the cord?",
    "options": [
      {
        "text": "T12-L1",
        "explanation": "Incorrect. This level is well above the conus even in an adult and is far too high in an infant, posing a clear risk of cord injury. This would be the correct answer only if one were intentionally targeting the cord itself, which is never the goal of a lumbar puncture."
      },
      {
        "text": "L1-L2",
        "explanation": "Incorrect. L1-L2 is approximately where the conus sits in an adult and is above the conus in a neonate (~L3), so a needle here risks striking the cord. This would be the correct answer if the question asked where the adult conus typically terminates, not where to safely place an infant LP."
      },
      {
        "text": "L2-L3",
        "explanation": "Incorrect. Because the neonatal conus lies near L3, the L2-L3 interspace is too high and could injure the cord. This would be the correct answer if the conus in an infant ended substantially higher than it actually does."
      },
      {
        "text": "L3-L4, directly at the level of the neonatal conus",
        "explanation": "Incorrect. Placing the needle at L3-L4 in a neonate is at the level of the conus itself and risks direct cord injury; the goal is to enter below the conus. This would be the correct answer if the aim were to sample at the conus, which would be unsafe."
      },
      {
        "text": "L4-L5, below the conus",
        "explanation": "Correct. Because the infant conus medullaris lies lower (~L3) than in the adult, the L4-L5 interspace is below the cord and is the safe target, accessing the lumbar cistern where only the cauda equina nerve roots float in CSF. These roots are pushed aside rather than impaled. This is precisely why clinicians favor the lower lumbar interspaces for lumbar puncture even in infants.",
        "isCorrect": true
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Infant conus is lower (~L3) than adult (L1-L2); perform LP at L4-L5 (below the conus) to avoid the cord and enter the cauda equina.",
    "pdfPage": 20,
    "pdfQuote": "shifts the location of the conus medullaris"
  },
  {
    "id": 20,
    "category": "Neuroembryology: Congenital Defects",
    "questionText": "A newborn whose mother drank alcohol heavily throughout pregnancy has a head circumference far below the 3rd percentile with a sloping forehead. Over the following months the infant shows significant developmental delay, and imaging reveals a small brain with a simplified gyral pattern. The sutures are open and not prematurely fused. Which mechanism best explains why this infant's skull is so small?",
    "options": [
      {
        "text": "Premature fusion of cranial sutures mechanically restricts brain growth",
        "explanation": "Incorrect. That describes craniosynostosis, in which sutures fuse early and constrain a normally growing brain; here the sutures are open and the primary problem is the brain itself. This would be the correct answer if the sutures were fused and the underlying brain were of normal size."
      },
      {
        "text": "Accumulating cerebrospinal fluid compresses the cerebral hemispheres and thins the skull",
        "explanation": "Incorrect. CSF accumulation (hydrocephalus) enlarges the head rather than producing a small calvaria, and this infant has a small head with a small brain. This would be the correct answer if the head were enlarging with dilated ventricles and bulging fontanelles."
      },
      {
        "text": "Reduced neurogenesis yields an under-grown brain that fails to drive expansion of the calvaria",
        "explanation": "Correct. This is microcephaly: a primary reduction in neurogenesis. Normally the growing brain forces the overlying calvarial bones to expand to accommodate it; when neurogenesis is reduced, the small brain provides little growth stimulus, so the calvaria also grows slowly and the head is small. Prenatal alcohol exposure (along with genetic causes, congenital infections, and ionizing radiation) is a recognized cause.",
        "isCorrect": true
      },
      {
        "text": "Failure of the prosencephalon to divide along the midline into paired hemispheres",
        "explanation": "Incorrect. That describes holoprosencephaly, which features a fused forebrain and midline facial anomalies rather than a symmetric, divided but small brain. This would be the correct answer if imaging showed a single fused forebrain ventricle with cyclopia."
      },
      {
        "text": "Herniation of brain tissue through a defect in the occipital bone",
        "explanation": "Incorrect. That describes an encephalocele, an external herniation through a skull defect, not a uniformly small skull from reduced brain growth. This would be the correct answer if there were a skin-covered occipital sac containing brain tissue."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Microcephaly = primary reduced neurogenesis; the calvaria is small because brain growth normally drives skull growth. Causes: genetic, infection (Zika/rubella/Toxoplasma), alcohol, radiation.",
    "pdfPage": 38,
    "pdfQuote": "reduction in neurogenesis"
  }
];
